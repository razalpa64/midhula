import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Guides } from "@/components/Guides";
import { PublicShell } from "@/components/PublicShell";

export const metadata: Metadata = pageMetadata({
  title: "Free Malayalam fish-care guides",
  description:
    "Free Malayalam fish-care, breeding and live-feed guides from Midhula Farm Hut, Thrissur. Each guide links to the matching varieties in the shop.",
  path: "/guides",
});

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
