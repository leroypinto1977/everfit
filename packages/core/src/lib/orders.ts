import crypto from "crypto";
import { and, count, desc, eq, ilike, inArray, or, sql } from "drizzle-orm";
import { db } from "../db";
import { customers, inventoryMovements, orderEvents, orders, productVariants, refunds } from "../db/schema";
import { redeemCoupon } from "./coupons";
import { getGstRate } from "./settings";
import { getPurchasableVariant } from "./catalog";

/**
 * Order persistence on Neon Postgres (Drizzle). Every status transition is
 * guarded by a conditional UPDATE (atomic — safe against the verify/webhook
 * race) and recorded in order_events so the admin timeline shows who did
 * what. DATABASE_URL is required; the old JSON-file fallback is gone.
 */

export type OrderStatus =
  | "created"
  | "paid"
  | "shipped"
  | "delivered"
  | "cancelled"
  | "refunded"
  | "failed";

export interface Order {
  id: string; // razorpay order_id, or manual_<uuid>
  paymentId?: string;
  status: OrderStatus;
  source: string; // "online" | "manual"
  paymentMethod?: string;
  amount: number; // paise
  currency: string;
  item?: string;
  variantKey?: string;
  qty: number;
  couponCode?: string;
  discount: number; // paise off list price
  gstRate?: number; // rate charged on this order, snapshotted at payment
  courier?: string;
  tracking?: string;
  invoiceNo?: number;
  customerId?: string;
  customer: {
    name: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    pincode: string;
  };
  createdAt: string;
  paidAt?: string;
  shippedAt?: string;
  deliveredAt?: string;
  cancelledAt?: string;
  refundedAt?: string;
}

export interface OrderEvent {
  id: string;
  type: string;
  note: string | null;
  actor: string;
  createdAt: string;
}

type Row = typeof orders.$inferSelect;

function toOrder(r: Row): Order {
  return {
    id: r.id,
    paymentId: r.paymentId ?? undefined,
    status: r.status as OrderStatus,
    source: r.source,
    paymentMethod: r.paymentMethod ?? undefined,
    amount: r.amount,
    currency: r.currency,
    item: r.item ?? undefined,
    variantKey: r.variantKey ?? undefined,
    qty: r.qty,
    couponCode: r.couponCode ?? undefined,
    discount: r.discount,
    gstRate: r.gstRate == null ? undefined : Number(r.gstRate),
    courier: r.courier ?? undefined,
    tracking: r.tracking ?? undefined,
    invoiceNo: r.invoiceNo ?? undefined,
    customerId: r.customerId ?? undefined,
    customer: {
      name: r.name,
      email: r.email,
      phone: r.phone,
      address: r.address,
      city: r.city,
      state: r.state,
      pincode: r.pincode,
    },
    createdAt: r.createdAt.toISOString(),
    paidAt: r.paidAt?.toISOString(),
    shippedAt: r.shippedAt?.toISOString(),
    deliveredAt: r.deliveredAt?.toISOString(),
    cancelledAt: r.cancelledAt?.toISOString(),
    refundedAt: r.refundedAt?.toISOString(),
  };
}

export function normalizePhone(phone: string) {
  return phone.replace(/\D/g, "").slice(-10);
}

async function logEvent(orderId: string, type: string, actor: string, note?: string) {
  await db().insert(orderEvents).values({ orderId, type, actor, note });
}

/**
 * Timeline entry for an email outcome (used by notify.ts). Never throws —
 * a logging hiccup must not break the payment or fulfilment flow around it.
 */
export async function logEmailEvent(orderId: string, note: string, actor = "system") {
  try {
    await logEvent(orderId, "email", actor, note);
  } catch (err) {
    console.error(`Could not log email event for ${orderId}:`, err);
  }
}

/* ---------- create ---------- */

export async function saveOrder(input: {
  id: string;
  amount: number;
  currency: string;
  item: string;
  variantKey: string;
  qty?: number;
  couponCode?: string;
  discount?: number;
  unitCost?: number | null; // paise, COGS per unit snapshotted at checkout
  customer: Order["customer"];
}) {
  const c = input.customer;

  // One customer record per phone. An existing record keeps its details here:
  // anyone can start a checkout with any phone number, so the details are only
  // taken from an order once it is paid (see markPaid).
  const [cust] = await db()
    .insert(customers)
    .values({
      phone: normalizePhone(c.phone),
      name: c.name,
      email: c.email,
      address: c.address,
      city: c.city,
      state: c.state,
      pincode: c.pincode,
    })
    .onConflictDoUpdate({ target: customers.phone, set: { phone: sql`excluded.phone` } }) // no-op, returns the id
    .returning({ id: customers.id });

  await db().insert(orders).values({
    id: input.id,
    customerId: cust.id,
    status: "created",
    amount: input.amount,
    currency: input.currency,
    item: input.item,
    variantKey: input.variantKey,
    qty: input.qty ?? 1,
    couponCode: input.couponCode ?? null,
    discount: input.discount ?? 0,
    unitCost: input.unitCost ?? null,
    name: c.name,
    email: c.email,
    phone: c.phone,
    address: c.address,
    city: c.city,
    state: c.state,
    pincode: c.pincode,
  });

  await logEvent(input.id, "created", "customer");
}

/* ---------- read ---------- */

export async function getOrder(id: string): Promise<Order | null> {
  const rows = await db().select().from(orders).where(eq(orders.id, id)).limit(1);
  return rows[0] ? toOrder(rows[0]) : null;
}

export async function listOrders(opts?: {
  status?: OrderStatus | "";
  q?: string;
  limit?: number;
  offset?: number;
}): Promise<{ orders: Order[]; total: number }> {
  const conditions = [];
  if (opts?.status) conditions.push(eq(orders.status, opts.status));
  if (opts?.q) {
    const like = `%${opts.q.trim()}%`;
    conditions.push(
      or(
        ilike(orders.id, like),
        ilike(orders.name, like),
        ilike(orders.phone, like),
        ilike(orders.email, like),
        ilike(orders.pincode, like)
      )
    );
  }
  const where = conditions.length ? and(...conditions) : undefined;

  const [rows, totals] = await Promise.all([
    db()
      .select()
      .from(orders)
      .where(where)
      .orderBy(desc(orders.createdAt))
      .limit(opts?.limit ?? 50)
      .offset(opts?.offset ?? 0),
    db().select({ n: count() }).from(orders).where(where),
  ]);

  return { orders: rows.map(toOrder), total: totals[0].n };
}

/**
 * One-query dashboard counters: fulfilment backlog plus recent checkouts that
 * never became revenue (payment failed, or abandoned before paying).
 */
export async function getOrderCounts() {
  const [row] = await db()
    .select({
      toShip: sql<number>`count(*) filter (where ${orders.status} = 'paid')::int`,
      failed7d: sql<number>`count(*) filter (where ${orders.status} = 'failed' and ${orders.createdAt} > now() - interval '7 days')::int`,
      abandoned7d: sql<number>`count(*) filter (where ${orders.status} = 'created' and ${orders.createdAt} > now() - interval '7 days' and ${orders.createdAt} < now() - interval '1 hour')::int`,
    })
    .from(orders);
  return row;
}

export async function getOrderEvents(orderId: string): Promise<OrderEvent[]> {
  const rows = await db()
    .select()
    .from(orderEvents)
    .where(eq(orderEvents.orderId, orderId))
    .orderBy(desc(orderEvents.createdAt));
  return rows.map((e) => ({
    id: e.id,
    type: e.type,
    note: e.note,
    actor: e.actor,
    createdAt: e.createdAt.toISOString(),
  }));
}

export async function getOrderRefunds(orderId: string) {
  return db().select().from(refunds).where(eq(refunds.orderId, orderId));
}

/* ---------- stock ---------- */

export const LOW_STOCK_THRESHOLD = 5;

/**
 * Adjust tracked stock, log a ledger movement, and return the variant's new
 * level (null = untracked, no change made). Runs in a transaction so the
 * stock total and its ledger entry can never drift apart.
 */
async function adjustStock(
  variantKey: string | null | undefined,
  delta: number,
  reason: "sale" | "return" | "manual_sale",
  orderId?: string
) {
  if (!variantKey) return null;
  return db().transaction(async (tx) => {
    const rows = await tx
      .update(productVariants)
      .set({ stock: sql`${productVariants.stock} + ${delta}` })
      .where(and(eq(productVariants.key, variantKey), sql`${productVariants.stock} IS NOT NULL`))
      .returning({
        id: productVariants.id,
        weight: productVariants.weight,
        sku: productVariants.sku,
        stock: productVariants.stock,
      });
    const v = rows[0];
    if (v) {
      await tx
        .insert(inventoryMovements)
        .values({ variantId: v.id, delta, reason, orderId: orderId ?? null });
    }
    return v ?? null;
  });
}

/* ---------- transitions ---------- */

/**
 * Transition an order to paid exactly once. Both the browser verify call and
 * the Razorpay webhook race to confirm a payment — `transitioned` tells the
 * caller whether THIS call won (and should send notifications). Also assigns
 * the invoice number and decrements tracked stock.
 */
export async function markPaid(id: string, paymentId: string, method?: string, fee?: number) {
  // Snapshot the rate in force right now. The invoice this order will print
  // months from now must show what the customer was actually charged, not
  // whatever the rate has since been changed to.
  const gstRate = await getGstRate();

  const rows = await db()
    .update(orders)
    .set({
      status: "paid",
      paymentId,
      paidAt: new Date(),
      gstRate: String(gstRate),
      invoiceNo: sql`nextval('invoice_seq')::int`,
      ...(method ? { paymentMethod: method } : {}),
      ...(fee != null ? { fee } : {}),
    })
    .where(and(eq(orders.id, id), inArray(orders.status, ["created", "failed"])))
    .returning();

  if (!rows[0]) {
    // the other path (verify/webhook) already marked it paid — still backfill
    // the method / fee if this call is the one that knows them (usually the webhook,
    // whose captured event carries both). Only fills gaps, never overwrites.
    if (method) {
      await db()
        .update(orders)
        .set({ paymentMethod: method })
        .where(and(eq(orders.id, id), sql`${orders.paymentMethod} IS NULL`));
    }
    if (fee != null) {
      await db()
        .update(orders)
        .set({ fee })
        .where(and(eq(orders.id, id), eq(orders.fee, 0)));
    }
    return { order: await getOrder(id), transitioned: false, lowStock: [] };
  }

  // A paid order proves the phone belongs to whoever placed it: its details now win.
  const o = rows[0];
  if (o.customerId) {
    await db()
      .update(customers)
      .set({ name: o.name, email: o.email, address: o.address, city: o.city, state: o.state, pincode: o.pincode })
      .where(eq(customers.id, o.customerId));
  }

  const variant = await adjustStock(rows[0].variantKey, -rows[0].qty, "sale", id);
  if (rows[0].couponCode) await redeemCoupon(rows[0].couponCode);
  await logEvent(id, "paid", "system", `Razorpay payment ${paymentId}`);

  // flag a low-stock alert only on the transition past the threshold (not every sale)
  const lowStock =
    variant && variant.stock !== null && variant.stock <= LOW_STOCK_THRESHOLD &&
    variant.stock + rows[0].qty > LOW_STOCK_THRESHOLD
      ? [{ weight: variant.weight, sku: variant.sku, stock: variant.stock }]
      : [];

  return { order: toOrder(rows[0]), transitioned: true, lowStock };
}

/** Failed payment — only flips orders still awaiting payment (never clobbers a paid one). */
export async function markFailed(id: string, note?: string) {
  const rows = await db()
    .update(orders)
    .set({ status: "failed" })
    .where(and(eq(orders.id, id), eq(orders.status, "created")))
    .returning();
  if (rows[0]) await logEvent(id, "failed", "system", note);
  return rows[0] ? toOrder(rows[0]) : null;
}

export async function markShipped(
  id: string,
  opts: { courier?: string; tracking?: string; actor: string }
) {
  const rows = await db()
    .update(orders)
    .set({
      status: "shipped",
      shippedAt: new Date(),
      courier: opts.courier || null,
      tracking: opts.tracking || null,
    })
    .where(and(eq(orders.id, id), eq(orders.status, "paid")))
    .returning();
  if (rows[0]) {
    const via = [opts.courier, opts.tracking].filter(Boolean).join(" ");
    await logEvent(id, "shipped", opts.actor, via || undefined);
  }
  return rows[0] ? toOrder(rows[0]) : null;
}

export async function markDelivered(id: string, actor: string) {
  const rows = await db()
    .update(orders)
    .set({ status: "delivered", deliveredAt: new Date() })
    .where(and(eq(orders.id, id), eq(orders.status, "shipped")))
    .returning();
  if (rows[0]) await logEvent(id, "delivered", actor);
  return rows[0] ? toOrder(rows[0]) : null;
}

/** Cancel an order that never got paid. Paid orders go through refunds instead. */
export async function cancelOrder(id: string, actor: string) {
  const rows = await db()
    .update(orders)
    .set({ status: "cancelled", cancelledAt: new Date() })
    .where(and(eq(orders.id, id), inArray(orders.status, ["created", "failed"])))
    .returning();
  if (rows[0]) await logEvent(id, "cancelled", actor);
  return rows[0] ? toOrder(rows[0]) : null;
}

/** Record a Razorpay refund: flips status, restores tracked stock. */
export async function markRefunded(
  id: string,
  refund: { refundId: string; amount: number; reason?: string },
  actor: string
) {
  const rows = await db()
    .update(orders)
    .set({ status: "refunded", refundedAt: new Date() })
    .where(and(eq(orders.id, id), inArray(orders.status, ["paid", "shipped", "delivered"])))
    .returning();
  if (!rows[0]) return null;

  await db()
    .insert(refunds)
    .values({
      id: refund.refundId,
      orderId: id,
      amount: refund.amount,
      reason: refund.reason,
    })
    .onConflictDoNothing();
  await adjustStock(rows[0].variantKey, rows[0].qty, "return", id);
  await logEvent(id, "refund_initiated", actor, refund.reason);
  return toOrder(rows[0]);
}

/** Razorpay webhook confirmation that a refund reached the customer. */
export async function markRefundProcessed(refundId: string) {
  const rows = await db()
    .update(refunds)
    .set({ status: "processed" })
    .where(eq(refunds.id, refundId))
    .returning();
  if (rows[0]) await logEvent(rows[0].orderId, "refund_processed", "system");
  return rows[0] ?? null;
}

/** Razorpay webhook signal that a refund bounced — flags it for manual follow-up. */
export async function markRefundFailed(refundId: string) {
  const rows = await db()
    .update(refunds)
    .set({ status: "failed" })
    .where(eq(refunds.id, refundId))
    .returning();
  if (rows[0]) {
    await logEvent(
      rows[0].orderId,
      "refund_failed",
      "system",
      "Razorpay could not complete the refund — check the Razorpay dashboard and retry."
    );
  }
  return rows[0] ?? null;
}

export async function addOrderNote(id: string, note: string, actor: string) {
  await logEvent(id, "note", actor, note);
}

/* ---------- manual / offline sales ---------- */

/**
 * Record an offline sale (cash / in-person). Creates a paid order with
 * source = "manual", decrements tracked stock (logged as a manual_sale
 * movement), and assigns an invoice number — so it flows into revenue exactly
 * like an online order.
 */
export async function recordManualSale(input: {
  variantKey: string;
  qty: number;
  amount: number; // paise, total charged
  paymentMethod: string; // cash | upi | card | other
  customerName?: string;
  customerPhone?: string;
  note?: string;
  paidAt?: Date;
  actor: string;
}) {
  const variant = await getPurchasableVariant(input.variantKey);
  if (!variant) throw new Error("Unknown product variant");

  const qty = Math.max(1, Math.floor(input.qty));
  const id = `manual_${crypto.randomUUID()}`;
  const paidAt = input.paidAt ?? new Date();
  const name = input.customerName?.trim() || "Walk-in customer";
  const phone = input.customerPhone?.trim() || "";
  const item = `${variant.productName} — ${variant.weight} × ${qty} (${variant.label})`;

  // link to a customer record only when a phone number is supplied
  let customerId: string | null = null;
  if (phone) {
    const [cust] = await db()
      .insert(customers)
      .values({ phone: normalizePhone(phone), name, email: "" })
      .onConflictDoUpdate({ target: customers.phone, set: { name } })
      .returning({ id: customers.id });
    customerId = cust.id;
  }

  await db()
    .insert(orders)
    .values({
      id,
      customerId,
      status: "paid",
      source: "manual",
      paymentMethod: input.paymentMethod,
      amount: input.amount,
      currency: "INR",
      item,
      variantKey: input.variantKey,
      qty,
      unitCost: variant.cost ?? null,
      gstRate: String(await getGstRate()),
      paidAt,
      invoiceNo: sql`nextval('invoice_seq')::int`,
      name,
      email: "",
      phone,
      address: "",
      pincode: "",
    });

  await adjustStock(input.variantKey, -qty, "manual_sale", id);
  await logEvent(
    id,
    "paid",
    input.actor,
    `Manual sale · ${input.paymentMethod}${input.note ? ` · ${input.note}` : ""}`
  );
  return id;
}
