import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = pageMetadata({
  title: "Dispatch and delivery across India",
  description:
    "How Midhula Farm Hut dispatches live ornamental fish and live feeds from Chembuchira, Thrissur, across Kerala and India. Charges and dispatch day are confirmed on WhatsApp.",
  path: "/shipping",
});

export default function ShippingPage() {
  return (
    <LegalPage title="Dispatch & delivery">
      <p>
        Live fish leave Chembuchira in oxygen-sealed bags. We send across Kerala and the
        rest of India by courier. Dispatch day, tracking and DOA terms are agreed on
        WhatsApp before you pay.
      </p>
      <p>
        Listed prices on the site do not include delivery. Delivery charge depends on
        destination, box size and the current courier rate — we quote it with the batch.
      </p>
      <p>
        If a fish arrives unwell, message us with a photo as soon as the box opens. Cover
        is what we agreed before dispatch, not a surprise after.
      </p>
      <p>There is no online payment on this website. Payment is arranged on WhatsApp.</p>
    </LegalPage>
  );
}
