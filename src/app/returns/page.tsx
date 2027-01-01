import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = pageMetadata({
  title: "Returns and dead-on-arrival terms",
  description:
    "Dead-on-arrival and return terms for live ornamental fish from Midhula Farm Hut. Cover and next steps are agreed on WhatsApp before you pay.",
  path: "/returns",
});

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
