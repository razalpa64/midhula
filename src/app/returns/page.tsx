import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Returns",
  description:
    "Returns and dead-on-arrival terms for live orders from Midhula Farm Hut.",
  alternates: { canonical: "/returns" },
};

export default function ReturnsPage() {
  return (
    <LegalPage title="Returns & DOA">
      <p>
        Live fish are not a standard fashion return. Dispatch, DOA cover and what happens
        if a fish arrives unwell are agreed on WhatsApp before you pay — with a photo of
        the box as soon as it opens.
      </p>
      <p>
        There is no automated refund on this website because there is no online payment
        here. Any refund or replacement is arranged in the same WhatsApp thread as the
        enquiry.
      </p>
    </LegalPage>
  );
}
