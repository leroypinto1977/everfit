import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "100Transform — a 100-day transformation by EVHERFIT" },
  description:
    "100Transform by EVHERFIT: 100 days, 4 experts, 1 woman — you. A personal team led by Manjula Narayanan. Lose 10 kg in 100 days at home, no supplements, no gym.",
  // Served at 100transform.evherfit.com (deploy/hostinger/100transform).
  alternates: { canonical: "https://100transform.evherfit.com/" },
  openGraph: {
    url: "https://100transform.evherfit.com/",
    title: "100Transform by EVHERFIT",
    description: "100 days. 4 experts. 1 woman: you. Lose 10 kg at home, no supplements, no gym.",
  },
};

export default function TransformLayout({ children }: { children: React.ReactNode }) {
  // `.one-to-one` hides the storefront navbar (globals.css); fonts and colours are the storefront's own.
  return <div className="one-to-one flex-1 overflow-x-clip bg-background text-foreground">{children}</div>;
}
