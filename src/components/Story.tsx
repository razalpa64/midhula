"use client";

import { BRAND_INFO } from "@/data/farmData";

export function Story() {
  return (
    <section id="story" className="mx-auto max-w-[820px] px-5 py-16 text-center md:px-8 md:py-24">
      <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-muted">Apparently</p>
      <blockquote className="mt-6 font-serif text-[clamp(1.45rem,3.4vw,2.4rem)] leading-snug text-ink">
        “{BRAND_INFO.storyQuote}”
      </blockquote>
      <p className="mt-6 text-sm text-muted">— The founder, Midhula Farm Hut</p>
    </section>
  );
}
