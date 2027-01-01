import type { Metadata } from "next";
import { Faq } from "@/components/Faq";
import { PublicShell } from "@/components/PublicShell";
import { FAQS } from "@/data/farmData";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers about ordering on WhatsApp, listed prices, dispatch across India and caring for live ornamental fish from Midhula Farm Hut.",
  alternates: { canonical: "/faq" },
};

// Same questions and answers as the visible FAQ.
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function FaqPage() {
  return (
    <PublicShell>
      <main id="main-content">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
        <h1 className="sr-only">Midhula Farm Hut FAQ</h1>
        <Faq />
      </main>
    </PublicShell>
  );
}
