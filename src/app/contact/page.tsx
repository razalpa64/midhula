import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/LegalPage";
import { BRAND_INFO } from "@/data/farmData";

export const metadata: Metadata = pageMetadata({
  title: "Contact and visit the farm",
  description:
    "Contact Midhula Farm Hut in Nooluvally, Chembuchira, Thrissur by WhatsApp, phone or email. Enquiries are confirmed on WhatsApp, not by opening the chat.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <LegalPage title="Contact">
      <p>
        Message the farm on WhatsApp for live batches, dispatch and visits. Do not treat
        an opened chat as a confirmed order.
      </p>
      <ul className="space-y-2">
        <li>
          WhatsApp:{" "}
          <a className="font-semibold text-navy" href={BRAND_INFO.defaultWhatsappUrl} target="_blank" rel="noreferrer">
            {BRAND_INFO.primaryPhoneDisplay}
          </a>
        </li>
        <li>
          Phone: <a href={BRAND_INFO.primaryPhoneHref}>{BRAND_INFO.primaryPhoneDisplay}</a>
        </li>
        <li>
          Email: <a href={BRAND_INFO.emailHref}>{BRAND_INFO.email}</a>
        </li>
        <li>{BRAND_INFO.address}</li>
        <li>
          <a href={BRAND_INFO.googleMapsUrl} target="_blank" rel="noreferrer" className="font-semibold text-navy">
            Open maps
          </a>
        </li>
        <li>
          <a href={BRAND_INFO.googleBusinessUrl} target="_blank" rel="noreferrer" className="font-semibold text-navy">
            Google Business Profile
          </a>
        </li>
      </ul>
    </LegalPage>
  );
}
