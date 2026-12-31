"use client";

import type { ReactNode } from "react";
import { PublicShell } from "./PublicShell";

export function LegalPage({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <PublicShell>
      <main id="main-content" className="mx-auto max-w-[720px] px-4 py-10 md:py-14">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">
          Midhula Farm Hut
        </p>
        <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight">{title}</h1>
        <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted">{children}</div>
      </main>
    </PublicShell>
  );
}
