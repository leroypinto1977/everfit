import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "100Transform Challenge by EVHERFIT — 100 Days. 5 Rules. 1 Stronger You." },
  description:
    "The 100Transform Challenge by EVHERFIT: 100 days of personalised one-to-one coaching led by Manjula Narayanan. Five rules, one stronger you. At home, no supplements.",
  // Served at 100transform.evherfit.com (deploy/hostinger/100transform).
  alternates: { canonical: "https://100transform.evherfit.com/" },
  openGraph: {
    url: "https://100transform.evherfit.com/",
    title: "100Transform Challenge by EVHERFIT",
    description: "100 Days. 5 Rules. 1 Stronger You. A commitment to yourself.",
  },
};

export default function TransformLayout({ children }: { children: React.ReactNode }) {
  // `.one-to-one` hides the storefront navbar (globals.css); fonts and colours are the storefront's own.
  return <div className="one-to-one flex-1 overflow-x-clip bg-background text-foreground">{children}</div>;
}
