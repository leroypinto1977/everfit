import type { Order } from "../orders";
import type { NewLead } from "../leads";
import type { LeadTemperature } from "../lead-score";
import { courierName, trackingUrl } from "../couriers";
import {
  adminUrl,
  brand,
  button,
  esc,
  heading,
  inr,
  mono,
  panel,
  paragraph,
  plainEmail,
  row,
  shell,
  siteUrl,
  summary,
} from "./render";

// Words, not emoji, in every subject: an emoji subject is one of the signals Gmail uses to file mail under Promotions.
const RATING_TAG: Record<LeadTemperature, string> = { hot: "Hot lead", warm: "Warm lead", cold: "Cold lead" };

/**
 * Each template returns { subject, html }. Templates are pure — all sending,
 * env checks and error handling live in notify.ts.
 */
export interface Email {
  subject: string;
  html: string;
  /** Plain-text alternative. Mail with only an HTML part reads as a newsletter to Gmail's tabbing. */
  text?: string;
}

// Everything in an order's customer block was typed into the public checkout
// form, so it is escaped before it meets the markup.
function shipTo(o: Order) {
  const c = o.customer;
  return esc(`${c.address}, ${c.city}, ${c.state}, ${c.pincode}`);
}

const name = (o: Order) => esc(o.customer.name);
const item = (o: Order) => esc(o.item ?? "EVHERFIT Infinity Band");

function orderSummary(o: Order) {
  const subtotal = o.amount + o.discount;
  return summary(
    [
      row("Item", o.item ?? "EVHERFIT Infinity Band"),
      o.discount > 0 ? row("Subtotal", inr(subtotal)) : "",
      o.discount > 0
        ? row(`Discount${o.couponCode ? ` (${o.couponCode})` : ""}`, `−${inr(o.discount)}`, { color: brand.green })
        : "",
      row("Total", inr(o.amount), { strong: true, color: brand.indigo }),
    ].join("")
  );
}

/* ---------- customer ---------- */

export function orderConfirmation(o: Order): Email {
  return {
    subject: "Your EVHERFIT order is confirmed",
    html: shell(
      [
        heading("Your order is confirmed"),
        paragraph(
          `Hi ${name(o)}, thank you for your order. Your ${item(o)} is being prepared and ships within 24 hours. We'll email tracking the moment it's on the way.`
        ),
        orderSummary(o),
        panel(
          `<strong>Shipping to</strong><br>${shipTo(o)}<br><br>
           <strong>Order ID</strong> ${mono(o.id)}`
        ),
        button("Track your order", siteUrl("/track")),
      ].join("")
    ),
  };
}

export function orderShipped(o: Order): Email {
  const link = trackingUrl(o.courier, o.tracking);
  const via = o.courier ? ` via ${courierName(o.courier)}` : "";
  return {
    subject: "Your EVHERFIT order is on the way",
    html: shell(
      [
        heading(`On its way${via}`),
        paragraph(
          `Hi ${name(o)}, your ${item(o)} just left our warehouse and is heading to you.`
        ),
        o.tracking
          ? panel(
              `<strong>Tracking number</strong><br>${mono(o.tracking)}${
                o.courier ? ` &middot; ${courierName(o.courier)}` : ""
              }`
            )
          : "",
        link ? button("Track your package", link) : button("Track your order", siteUrl("/track")),
        paragraph(`Order ${mono(o.id)} · Shipping to ${esc(o.customer.city)}.`),
      ].join("")
    ),
  };
}

export function orderDelivered(o: Order): Email {
  return {
    subject: "Your EVHERFIT order was delivered",
    html: shell(
      [
        heading("Your order has arrived"),
        paragraph(
          `Hi ${name(o)}, order ${mono(o.id)} was delivered. We hope you enjoy training with it.`
        ),
        panel(
          `Not quite right? You have <strong>7 days</strong> for a no-questions return, plus a 1-year warranty. Just reply to this email.`
        ),
      ].join("")
    ),
  };
}

export function refundInitiated(o: Order, amount: number): Email {
  return {
    subject: "Your EVHERFIT refund is on its way",
    html: shell(
      [
        heading("Refund initiated"),
        paragraph(
          `Hi ${name(o)}, we've initiated a refund for order ${mono(o.id)}. It typically reaches your account in 5–7 working days.`
        ),
        summary(row("Refund amount", inr(amount), { strong: true, color: brand.indigo })),
        paragraph(`If you don't see it after a week, reply to this email and we'll chase it for you.`),
      ].join("")
    ),
  };
}

export function paymentFailed(o: Order): Email {
  return {
    subject: "Your EVHERFIT payment didn't go through",
    html: shell(
      [
        heading("Your payment didn't go through"),
        paragraph(
          `Hi ${name(o)}, your payment for the ${item(o)} didn't complete, so the order wasn't placed. No money was charged, and if your bank shows a hold, it's released automatically within 5–7 days.`
        ),
        button("Try the payment again", siteUrl("/product")),
        paragraph(`Hit a snag? Just reply to this email and we'll help you check out.`),
      ].join("")
    ),
  };
}

/* ---------- admin ---------- */

export function newOrderAdmin(o: Order): Email {
  const c = o.customer;
  return {
    subject: `New order ${inr(o.amount)} — ${c.name} (${c.city})`,
    html: shell(
      [
        heading("New order received"),
        summary(
          [
            row("Customer", c.name),
            row("Phone", c.phone),
            row("Email", c.email),
            row("Item", o.item ?? "EVHERFIT Infinity Band"),
            o.couponCode ? row("Coupon", `${o.couponCode} (−${inr(o.discount)})`, { color: brand.green }) : "",
            row("Total", inr(o.amount), { strong: true, color: brand.indigo }),
          ].join("")
        ),
        panel(`<strong>Ship to</strong><br>${shipTo(o)}<br><br>
          Order ${mono(o.id)}<br>Payment ${mono(o.paymentId ?? "—")}`),
        button("Open in admin panel", adminUrl(`/orders/${o.id}`)),
      ].join(""),
      { team: true }
    ),
  };
}

export function lowStockAdmin(items: { weight: string; sku: string; stock: number }[]): Email {
  return {
    subject: `Low stock: ${items.map((i) => i.weight).join(", ")}`,
    html: shell(
      [
        heading("Low stock alert"),
        paragraph(`These variants are running low. Restock or mark them sold out before they run dry.`),
        summary(
          items
            .map((i) =>
              row(`${i.weight} · ${i.sku}`, `${i.stock} left`, {
                strong: true,
                color: i.stock <= 0 ? brand.pink : brand.ink,
              })
            )
            .join("")
        ),
        button("Manage products", adminUrl("/products")),
      ].join(""),
      { team: true }
    ),
  };
}

export function passwordReset(input: { name: string; resetUrl: string }): Email {
  return {
    subject: "Reset your EVHERFIT admin password",
    html: shell(
      [
        heading("Reset your password"),
        paragraph(
          `Hi ${esc(input.name.split(" ")[0])}, we received a request to reset the password on your EVHERFIT admin account. Click below to choose a new one — the link is valid for 1 hour.`
        ),
        button("Reset my password", input.resetUrl),
        paragraph(
          `If you didn't request this, you can safely ignore this email — your password won't change until you open the link and set a new one.`
        ),
      ].join(""),
      { team: true }
    ),
  };
}

export function teammateWelcome(input: { name: string; email: string; role: string }): Email {
  return {
    subject: "You've been added to the EVHERFIT admin",
    html: shell(
      [
        heading(`Welcome to the team, ${input.name.split(" ")[0]}`),
        paragraph(
          `You've been added as <strong>${esc(input.role)}</strong> on the EVHERFIT store admin. Sign in with this email — the owner will share your password separately.`
        ),
        panel(`<strong>Your sign-in email</strong><br>${mono(input.email)}`),
        button("Go to admin sign-in", adminUrl("/login")),
        paragraph(`The first time you sign in, you'll be asked to choose your own password before the admin opens.`),
      ].join(""),
      { team: true }
    ),
  };
}

/* ---------- 1-to-1 leads ---------- */

/** Replace {{key}} placeholders; an unknown one is left as typed so the typo is visible. */
function fill(text: string, values: Record<string, string>) {
  return text.replace(/\{\{\s*(\w+)\s*\}\}/g, (whole, key: string) => values[key] ?? whole);
}

/**
 * The team's alert for a new 1-to-1 application. Subject and body are written
 * by the owner in Settings as plain text with {{placeholders}}; this turns that
 * text into a plain, personal-looking message with a text part. It used the
 * branded shell (header bar, footer links) until the team found these alerts
 * filed under Gmail's Promotions tab. Everything the lead typed arrived
 * through a public form, so each value is escaped before it meets the markup.
 */
export function leadNotification(lead: NewLead, template: { subject: string; body: string }): Email {
  const link = adminUrl(`/one-to-one?q=${encodeURIComponent(lead.ref)}`);
  const plain = { name: lead.name, phone: lead.phone, email: lead.email, ref: lead.ref, link, answers: "" };
  const uses = (key: string) => new RegExp(`\\{\\{\\s*${key}\\s*\\}\\}`).test(template.body);

  const answers = lead.answers
    .map(
      (a) =>
        `<span style="color:${brand.muted}">${esc(a.label)}</span><br>` +
        `${esc(a.value).replace(/\n/g, "<br>")}`
    )
    .join("<br><br>");
  const answersText = lead.answers.map((a) => `${a.label}\n${a.value}`).join("\n\n");
  const html: Record<string, string> = {
    name: esc(lead.name),
    phone: esc(lead.phone),
    email: esc(lead.email),
    ref: esc(lead.ref),
    link: `<a href="${link}">${esc(link)}</a>`,
    answers,
  };
  const p = (inner: string) => `<p style="margin:0 0 16px">${inner}</p>`;

  // The rating and every detail of the lead are always in the email, whatever
  // the owner's wording in Settings leaves out: the team decides whom to call
  // from the email alone. The owner's text sits between them.
  const r = lead.rating;
  const ratingLine = r ? `${RATING_TAG[r.temperature]} (${r.score} pts)` : "Not rated (no readiness answers)";
  const ratingHtml =
    p(`<b>Rating: ${esc(ratingLine)}</b>`) +
    (r?.reasons.length
      ? `<ul style="margin:0 0 16px;padding-left:20px">${r.reasons.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`
      : "");
  const ratingText = [`Rating: ${ratingLine}`, ...(r?.reasons ?? []).map((x) => `- ${x}`)].join("\n");

  const contact = { html: `Name: ${html.name}<br>WhatsApp: ${html.phone}<br>Email: ${html.email}<br>Reference: #${html.ref}`,
    text: `Name: ${lead.name}\nWhatsApp: ${lead.phone}\nEmail: ${lead.email}\nReference: #${lead.ref}` };
  const needsContact = !(uses("phone") && uses("email"));

  const ownerHtml = template.body
    .split(/\n{2,}/)
    .map((block) => p(fill(esc(block), html).replace(/\n/g, "<br>")))
    .join("");

  const bodyHtml = [
    ratingHtml,
    ownerHtml,
    needsContact ? p(contact.html) : "",
    uses("answers") ? "" : p(answers),
    uses("link") ? "" : p(html.link),
  ].join("");
  const bodyText = [
    ratingText,
    fill(template.body, { ...plain, answers: answersText }),
    needsContact ? contact.text : "",
    uses("answers") ? "" : answersText,
    uses("link") ? "" : link,
  ]
    .filter(Boolean)
    .join("\n\n");

  // The rating leads the subject so the inbox itself says whom to call first.
  const rating = r ? `${RATING_TAG[r.temperature]}, ${r.score} pts: ` : "";
  return {
    subject: (rating + fill(template.subject, plain)).replace(/\s+/g, " ").trim().slice(0, 200),
    html: plainEmail(bodyHtml),
    text: bodyText,
  };
}
