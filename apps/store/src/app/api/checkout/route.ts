import { NextResponse } from "next/server";
import { razorpay } from "@everfit/core/lib/razorpay";
import { saveOrder } from "@everfit/core/lib/orders";
import { getPurchasableVariant } from "@everfit/core/lib/catalog";
import { evaluateCoupon } from "@everfit/core/lib/coupons";
import { parseCheckout } from "@everfit/core/lib/checkout";

export async function POST(req: Request) {
  const parsed = parseCheckout(await req.json().catch(() => null));
  if ("error" in parsed) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }
  const { customer, variant: variantKey, coupon } = parsed;

  // Fail fast (before touching the DB) when payments aren't configured, so the
  // client gets a clear message instead of a keyId-less Razorpay modal error.
  if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
    return NextResponse.json(
      { error: "Online payments aren't available right now. Please try again shortly." },
      { status: 503 }
    );
  }

  // Price and availability come from the DB-backed catalog — the client only sends a key.
  const variant = await getPurchasableVariant(variantKey);
  if (!variant) {
    return NextResponse.json({ error: "This product is currently unavailable." }, { status: 400 });
  }
  if (variant.soldOut) {
    return NextResponse.json(
      { error: `The ${variant.weight} option is sold out. Please pick another weight.` },
      { status: 409 }
    );
  }

  const item = `${variant.productName} — ${variant.weight} (${variant.label})`;

  // Discount is recomputed server-side; a client-sent code is just a hint.
  let discount = 0;
  let couponCode: string | undefined;
  if (coupon) {
    const result = await evaluateCoupon(coupon, variant.price);
    if ("error" in result) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }
    discount = result.discount;
    couponCode = result.code;
  }
  const amount = variant.price - discount;

  // Razorpay rejects orders under 100 paise (₹1). A coupon that covers the whole
  // (or nearly all) price would otherwise surface as an opaque 500 from the SDK.
  if (amount < 100) {
    return NextResponse.json(
      { error: "This discount can't be applied to this item. Please remove the code or pick another option." },
      { status: 400 }
    );
  }

  let rzpOrder;
  try {
    rzpOrder = await razorpay().orders.create({
      amount,
      currency: "INR",
      notes: {
        product: item,
        customer_name: customer.name,
        customer_phone: customer.phone,
        ...(couponCode && { coupon: couponCode }),
      },
    });
  } catch (err) {
    // Log the SDK's message; the customer gets a plain one, not Razorpay internals.
    console.error("[checkout] Razorpay order create failed:", err);
    return NextResponse.json(
      { error: "We couldn't start the payment. Please try again in a moment." },
      { status: 502 }
    );
  }

  await saveOrder({
    id: rzpOrder.id,
    amount,
    currency: "INR",
    item,
    variantKey: variant.key,
    couponCode,
    discount,
    unitCost: variant.cost, // snapshot COGS at checkout for margin reporting
    customer,
  });

  return NextResponse.json({
    orderId: rzpOrder.id,
    amount,
    currency: "INR",
    keyId: process.env.RAZORPAY_KEY_ID,
  });
}
