import { NextResponse, type NextRequest } from "next/server";

/**
 * The 100 Transform coaching page is built at app/one-to-one but published on
 * its own subdomain. Hostinger points 100transform.evherfit.com at this same
 * app (hPanel → evherfit.com → Domains → "Another address for this app"), so
 * requests are split by host here:
 *
 *   100transform.evherfit.com/          → the page (rewrite, URL stays)
 *   100transform.evherfit.com/<other>   → evherfit.com/<other> (it's the store's)
 *   evherfit.com/one-to-one             → 100transform.evherfit.com/
 *
 * Works locally too: http://localhost:3000/one-to-one → 100transform.localhost:3000.
 */
const SUB = "100transform.";
const PAGE = "/one-to-one";

export function proxy(req: NextRequest) {
  const host = (req.headers.get("x-forwarded-host") ?? req.headers.get("host") ?? "").toLowerCase();
  const { pathname, search } = req.nextUrl;
  const proto = /(^|\.)localhost(:|$)/.test(host) ? "http:" : "https:";

  if (host.startsWith(SUB)) {
    if (pathname === "/") {
      const url = req.nextUrl.clone();
      url.pathname = PAGE;
      return NextResponse.rewrite(url);
    }
    const to = pathname === PAGE ? `${proto}//${host}/` : `${proto}//${host.slice(SUB.length)}${pathname}`;
    return NextResponse.redirect(to + search, 308);
  }

  if (pathname === PAGE) {
    return NextResponse.redirect(`${proto}//${SUB}${host.replace(/^www\./, "")}/${search}`, 308);
  }
}

export const config = {
  // Pages only. Assets, the page's images (/one-to-one/*.webp) and /api/leads
  // are served as they are on either host.
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
