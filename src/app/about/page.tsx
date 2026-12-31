import { AboutStory } from "@/components/AboutStory";
import { Faq } from "@/components/Faq";
import { Guides } from "@/components/Guides";
import { PublicShell } from "@/components/PublicShell";

export default function AboutPage() {
  return (
    <PublicShell>
      <main id="main-content">
        <AboutStory />
        <Guides />
        <Faq />
      </main>
    </PublicShell>
  );
}
