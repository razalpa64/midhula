import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { AboutStory } from "@/components/AboutStory";
import { Faq } from "@/components/Faq";
import { Guides } from "@/components/Guides";
import { PublicShell } from "@/components/PublicShell";

export const metadata: Metadata = pageMetadata({
  title: "About the farm",
  description:
    "Midhula Farm Hut is an ornamental fish farm in Nooluvally, Chembuchira, Thrissur, Kerala. Read the story and watch our free Malayalam fish-care guides.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <PublicShell>
      <main id="main-content">
        <h1 className="sr-only">About Midhula Farm Hut</h1>
        <AboutStory />
        <Guides />
        <Faq />
      </main>
    </PublicShell>
  );
}
