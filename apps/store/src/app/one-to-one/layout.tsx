import type { Metadata } from "next";
import { Montserrat } from "next/font/google";

// The 1-to-1 landing page keeps its own look (Montserrat on navy/cyan), not the storefront's.
const montserrat = Montserrat({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"] });

export const metadata: Metadata = {
  title: { absolute: "One To One — EVHERFIT" },
  description:
    "EVHERFIT One-to-One: a fully personalised 90-day program led by Manjula Narayanan. Lose 10 kg in 90 days at home — no supplements, no gym needed.",
  // Served at 100transform.evherfit.com (deploy/hostinger/100transform).
  alternates: { canonical: "https://100transform.evherfit.com/" },
  openGraph: { url: "https://100transform.evherfit.com/" },
};

export default function OneToOneLayout({ children }: { children: React.ReactNode }) {
  // `.one-to-one` (globals.css) repoints the shared --card / --muted tokens to this page's palette.
  return <div className={`${montserrat.className} one-to-one flex-1 overflow-x-hidden bg-navy text-white`}>{children}</div>;
}
