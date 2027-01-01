import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = pageMetadata({
  title: "Website and enquiry terms",
  description:
    "Terms for using the Midhula Farm Hut website and sending enquiries on WhatsApp. A listed price or an opened chat is not a confirmed order.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage title="Terms">
      <p>
        Midhula Farm Hut is a farm shop. The website is a catalogue and bag. Orders are
        enquired and confirmed on WhatsApp — not by opening the chat window.
      </p>
      <p>
        Listed prices are from our inventory list. Live fish, plants and feeds are
        confirmed by batch. Availability can change the same day.
      </p>
      <p>
        Do not treat a pre-filled WhatsApp message as a paid order, invoice or shipping
        label.
      </p>
    </LegalPage>
  );
}
