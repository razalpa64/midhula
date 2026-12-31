import { LegalPage } from "@/components/LegalPage";
import { BRAND_INFO } from "@/data/farmData";

export default function AboutPage() {
  return (
    <LegalPage title="About Midhula Farm Hut">
      <p>
        Midhula Farm Hut is an ornamental fish farm in Nooluvally, Chembuchira, Thrissur,
        Kerala. We farm-breed livebearers, cichlids, bettas, shrimp, plants and live feeds
        in our own ponds — not a trader list.
      </p>
      <blockquote className="border-l-2 border-navy pl-4 font-serif text-lg italic text-ink">
        “{BRAND_INFO.storyQuote}”
      </blockquote>
      <p>
        Browse the listed catalogue, add what you want to your bag, and send the list on
        WhatsApp. We confirm the live batch, price and dispatch before you pay. Opening
        WhatsApp is an enquiry, not a confirmed order.
      </p>
      <p>
        Farm: {BRAND_INFO.address}. WhatsApp {BRAND_INFO.primaryPhoneDisplay}.
      </p>
    </LegalPage>
  );
}
