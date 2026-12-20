/**
 * Validates the untrusted body of POST /api/checkout. Everything here ends up in
 * the orders and customers tables, in Razorpay's order notes and in emails, so
 * types and lengths are pinned down before any of it is stored.
 */

export interface CheckoutInput {
  customer: {
    name: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    pincode: string;
  };
  variant: string;
  coupon?: string;
}

const text = (v: unknown) => (typeof v === "string" ? v.trim() : "");

export function parseCheckout(input: unknown): CheckoutInput | { error: string } {
  if (!input || typeof input !== "object") return { error: "Invalid request." };
  const o = input as Record<string, unknown>;

  const name = text(o.name);
  const email = text(o.email).toLowerCase();
  const phone = text(o.phone);
  const address = text(o.address);
  const city = text(o.city);
  const state = text(o.state);
  const pincode = text(o.pincode).replace(/\s/g, "");
  const variant = text(o.variant);
  const coupon = text(o.coupon);

  if (!name || !email || !phone || !address || !pincode) return { error: "Missing required fields" };
  if (name.length > 120) return { error: "Please shorten the name." };
  if (email.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: "Please enter a valid email address." };
  }
  // At least 10 digits: order tracking matches on the last 10.
  const digits = phone.replace(/\D/g, "");
  if (phone.length > 24 || digits.length < 10 || digits.length > 15) {
    return { error: "Please enter a valid phone number." };
  }
  if (address.length > 500) return { error: "Please shorten the address." };
  if (city.length > 80 || state.length > 80) return { error: "Please shorten the city or state." };
  if (!/^\d{6}$/.test(pincode)) return { error: "Please enter a 6-digit PIN code." };
  if (!variant || variant.length > 80) return { error: "This product is currently unavailable." };

  return {
    customer: { name, email, phone, address, city, state, pincode },
    variant,
    ...(coupon ? { coupon: coupon.slice(0, 40) } : {}),
  };
}
