import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Faq } from "@/components/Faq";
import { PublicShell } from "@/components/PublicShell";
import { FAQS } from "@/data/farmData";

export const metadata: Metadata = pageMetadata({
  title: "FAQ: ordering, dispatch and live fish care",
  description:
    "Answers about WhatsApp enquiries, listed prices, dispatch across India, dead-on-arrival terms and caring for live ornamental fish from Midhula Farm Hut.",
  path: "/faq",
});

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
