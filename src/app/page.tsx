import type { Metadata } from "next";
import { HomePageClient } from "@/components/HomePageClient";
import { pageMetadata } from "@/lib/seo";

const TITLE = "Midhula Farm Hut — Farm-bred ornamental fish · Thrissur, Kerala";

export const metadata: Metadata = {
  ...pageMetadata({
    title: TITLE,
    description:
      "Farm-bred guppies, swordtails, platies, bettas, zebra danios, shrimp and live fish feeds from Midhula Farm Hut, Nooluvally, Chembuchira, Thrissur, Kerala. Enquire on WhatsApp for current batches.",
    path: "/",
  }),
  // The homepage title is already complete, so skip the "· Midhula Farm Hut" suffix.
  title: { absolute: TITLE },
};

export default function HomePage() {
  return <HomePageClient />;
}
