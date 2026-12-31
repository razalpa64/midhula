import { Guides } from "@/components/Guides";
import { PublicShell } from "@/components/PublicShell";

export default function GuidesPage() {
  return (
    <PublicShell>
      <main id="main-content">
        <Guides all />
      </main>
    </PublicShell>
  );
}
