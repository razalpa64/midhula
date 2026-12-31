import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms",
  description:
    "Terms for using the Midhula Farm Hut website and sending enquiries on WhatsApp.",
  alternates: { canonical: "/terms" },
};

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
