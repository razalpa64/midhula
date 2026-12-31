import { AboutStory } from "@/components/AboutStory";
import { Faq } from "@/components/Faq";
import { Guides } from "@/components/Guides";
import { PublicShell } from "@/components/PublicShell";
import { SectionEdge } from "@/components/SectionEdge";

export default function AboutPage() {
  return (
    <PublicShell>
      <main id="main-content">
        <AboutStory />
        <SectionEdge />
        <Guides />
        <SectionEdge />
        <Faq />
      </main>
    </PublicShell>
  );
}
