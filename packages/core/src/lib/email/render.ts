/**
 * Email design for EVHERFIT: a short letter, not a newsletter. White page, a
 * text wordmark, one column of copy, plain links and a two-line footer. The
 * earlier design (colour header bar, pill buttons, footer nav, hidden preview
 * text) was what Gmail filed under Promotions; a transactional note that looks
 * like one person wrote it is what lands in Primary.
 *
 * Table-based and inline-styled so it renders the same in Gmail, Outlook and
 * Apple Mail. No images or web fonts.
 */

import { peekSettings } from "../settings";

export const brand = {
  indigo: "#2b337d",
  pink: "#e56ca5",
  ink: "#22242c",
  muted: "#5e6478",
  line: "#e3e5f0",
  green: "#1d9e75",
};

const FONT = `-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif`;

export function siteUrl(path = "") {
  const base = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://evherfit.com").replace(/\/$/, "");
  return `${base}${path}`;
}

/**
 * Absolute URL into the admin panel, which is a separate deployment on its own
 * (private) domain — see ADMIN_URL. Used by the owner-facing emails only.
 * Falls back to the storefront so a missing env var yields a reachable link
 * rather than a broken one.
 */
export function adminUrl(path = "") {
  const base = (process.env.ADMIN_URL ?? process.env.NEXT_PUBLIC_SITE_URL ?? "https://evherfit.com").replace(
    /\/$/,
    ""
  );
  return `${base}${path}`;
}

export function inr(paise: number) {
  return `₹${(paise / 100).toLocaleString("en-IN")}`;
}

export function fmtDate(iso?: string) {
  if (!iso) return "";
  return new Date(iso).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });
}

export function esc(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/* ---------- components ---------- */

/** The email's one action: a plain bold link on its own line. `href` is ours, never user input. */
export function button(label: string, href: string) {
  return `<p style="margin:0 0 16px;font-family:${FONT};font-size:15px;line-height:1.6"><a href="${href}" style="color:${brand.indigo};font-weight:700">${esc(label)}</a></p>`;
}

/** A label/value row for the summary table. Both sides are plain text and escaped here. */
export function row(label: string, value: string, opts?: { strong?: boolean; color?: string }) {
  const color = opts?.color ?? brand.ink;
  const weight = opts?.strong ? "700" : "400";
  return `
  <tr>
    <td style="padding:9px 0;font-family:${FONT};font-size:14px;color:${brand.muted}">${esc(label)}</td>
    <td align="right" style="padding:9px 0;font-family:${FONT};font-size:14px;font-weight:${weight};color:${color}">${esc(value)}</td>
  </tr>`;
}

export function summary(rows: string) {
  return `
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"
         style="margin:8px 0 4px;border-top:1px solid ${brand.line};border-bottom:1px solid ${brand.line}">
    ${rows}
  </table>`;
}

/** A set-apart block (address, tracking number, return note): a left rule, no box. */
export function panel(html: string) {
  return `<div style="margin:16px 0;padding:2px 0 2px 14px;border-left:3px solid ${brand.line};font-family:${FONT};font-size:14px;color:${brand.ink};line-height:1.6">${html}</div>`;
}

export function heading(text: string) {
  return `<h1 style="margin:0 0 12px;font-family:${FONT};font-size:20px;font-weight:700;color:${brand.ink};line-height:1.3">${esc(text)}</h1>`;
}

export function paragraph(html: string) {
  return `<p style="margin:0 0 16px;font-family:${FONT};font-size:15px;color:${brand.ink};line-height:1.6">${html}</p>`;
}

export function mono(text: string) {
  return `<span style="font-family:'SFMono-Regular',Consolas,Menlo,monospace;font-size:13px;color:${brand.ink}">${esc(text)}</span>`;
}

/**
 * A message that looks written by a person: no header bar, logo, buttons or
 * footer links. For one-to-one notes the reader should see in Gmail's Primary
 * tab, with no wordmark or footer at all.
 */
export function plainEmail(bodyHtml: string) {
  return `<!doctype html><html><body style="margin:0;padding:16px"><div style="font-family:${FONT};font-size:15px;color:${brand.ink};line-height:1.6;max-width:600px">${bodyHtml}</div></body></html>`;
}

/* ---------- shell ---------- */

/**
 * Wrap body HTML in the letter layout. `team` marks an email to the Evherfit
 * team (alerts, admin access): its footer drops the customer support line.
 */
export function shell(bodyHtml: string, opts?: { team?: boolean }) {
  // Sync read: shell() is a pure string builder called from deep inside the
  // templates, and every send path awaits getSettings() before rendering, so
  // the snapshot is warm. Cold (first render in a fresh process) falls back to
  // the env value.
  const support = peekSettings().support_email;
  const footer = opts?.team
    ? "Sent to the Evherfit team by the store admin."
    : `Questions? Just reply to this email${
        support ? ` or write to <a href="mailto:${support}" style="color:${brand.muted}">${support}</a>` : ""
      }.<br>Evherfit, India`;

  return `<!DOCTYPE html>
<html lang="en"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>EVHERFIT</title>
</head>
<body style="margin:0;padding:0;background:#ffffff;-webkit-text-size-adjust:100%">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
    <tr><td style="padding:24px 16px">
      <table role="presentation" width="560" cellpadding="0" cellspacing="0" border="0" style="width:560px;max-width:100%">
        <tr><td style="padding-bottom:20px;font-family:${FONT};font-size:15px;font-weight:700;letter-spacing:2px;color:${brand.indigo}">EVHERFIT</td></tr>
        <tr><td>
          ${bodyHtml}
        </td></tr>
        <tr><td style="padding-top:16px;border-top:1px solid ${brand.line};font-family:${FONT};font-size:12px;color:${brand.muted};line-height:1.6">
          ${footer}
        </td></tr>
      </table>
    </td></tr>
  </table>
</body></html>`;
}

/* ---------- plain-text part ---------- */

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", nbsp: " ", middot: "·", zwnj: "" };

/**
 * The text/plain alternative of an HTML email. Every message is sent with one:
 * HTML-only mail is a bulk-mail signal to Gmail's tabs and to spam filters.
 * Links become "label: url" so they still work.
 */
export function toText(html: string) {
  return html
    .replace(/<(head|style)[\s\S]*?<\/\1>/gi, "")
    .replace(/<a\s[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, (_, href: string, inner: string) => {
      const label = inner.replace(/<[^>]+>/g, "").trim();
      const url = href.replace(/^mailto:/, "");
      return !label || label === url ? url : `${label}: ${url}`;
    })
    .replace(/<\/td>\s*<td[^>]*>/gi, ": ")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/(p|h1|div|tr|li|ul|table)>/gi, "\n\n")
    .replace(/<\/td>/gi, " ")
    .replace(/<[^>]+>/g, "")
    .replace(/&(\w+);/g, (whole, name: string) => ENTITIES[name] ?? whole)
    .replace(/[ \t]+/g, " ")
    .replace(/ ?\n ?/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}
