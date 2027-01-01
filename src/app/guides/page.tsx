import type { Metadata } from "next";
import { Guides } from "@/components/Guides";
import { PublicShell } from "@/components/PublicShell";

export const metadata: Metadata = {
  title: "Free Malayalam fish guides",
  description:
    "Free Malayalam fish care, breeding and live-feed guides from Midhula Farm Hut on YouTube.",
  alternates: { canonical: "/guides" },
};

export default function GuidesPage() {
  return (
    <PublicShell>
      <main id="main-content">
        <h1 className="sr-only">Free Malayalam fish guides</h1>
        <Guides all />
      </main>
    </PublicShell>
  );
}
