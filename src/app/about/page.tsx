import type { Metadata } from "next";
import { AboutStory } from "@/components/AboutStory";
import { Faq } from "@/components/Faq";
import { Guides } from "@/components/Guides";
import { PublicShell } from "@/components/PublicShell";

export const metadata: Metadata = {
  title: "About",
  description:
    "The story behind Midhula Farm Hut, an ornamental fish farm in Nooluvally, Chembuchira, Thrissur, Kerala, and our free Malayalam fish-care guides.",
  alternates: { canonical: "/about" },
};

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
