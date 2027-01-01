"use client";

import type { ReactNode } from "react";
import { FadeUp } from "./Motion";

// Shared header for the sections below the shop: eyebrow, headline, optional note and action.
export function SectionHead({
  eyebrow,
  title,
  note,
  action,
  tone = "light",
}: {
  eyebrow: string;
  title: ReactNode;
  note?: ReactNode;
  action?: ReactNode;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div className="min-w-0">
        <FadeUp>
          <p
            className={`inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] ${
              dark ? "text-white/70" : "text-muted"
            }`}
          >
            <span aria-hidden="true" className={`size-1.5 rounded-full ${dark ? "bg-white" : "bg-navy"}`} />
            {eyebrow}
          </p>
        </FadeUp>
        <FadeUp delay={0.08}>
          <h2
            className={`mt-2 font-display text-[1.5rem] font-extrabold leading-[1.1] tracking-tight md:text-[2.4rem] ${
              dark ? "text-white" : ""
            }`}
          >
            {title}
          </h2>
        </FadeUp>
        {note ? (
          <FadeUp delay={0.16}>
            <div className={`mt-2 max-w-xl text-sm leading-relaxed md:text-[15px] ${dark ? "text-white/75" : "text-muted"}`}>
              {note}
            </div>
          </FadeUp>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
