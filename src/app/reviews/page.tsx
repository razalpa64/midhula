import type { Metadata } from "next";
import { PublicShell } from "@/components/PublicShell";
import { Reviews } from "@/components/Reviews";

export const metadata: Metadata = {
  title: "Reviews",
  description:
    "What customers say about Midhula Farm Hut.",
  alternates: { canonical: "/reviews" },
};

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
