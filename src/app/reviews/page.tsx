import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PublicShell } from "@/components/PublicShell";
import { Reviews } from "@/components/Reviews";

export const metadata: Metadata = pageMetadata({
  title: "Customer reviews",
  description:
    "What customers say about buying ornamental fish and live feeds from Midhula Farm Hut in Thrissur, Kerala, with a link to the Google business listing.",
  path: "/reviews",
});

export default function ReviewsPage() {
  return (
    <PublicShell>
      <main id="main-content">
        <h1 className="sr-only">Midhula Farm Hut reviews</h1>
        <Reviews />
      </main>
    </PublicShell>
  );
}
