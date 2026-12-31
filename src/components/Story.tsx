"use client";

import { BRAND_INFO } from "@/data/farmData";

export function Story() {
  return (
    <section id="story" className="mx-auto max-w-[800px] px-5 py-12 text-center md:px-8 md:py-16">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Our story</p>
      <blockquote className="mt-4 font-serif text-[1.35rem] italic leading-snug text-ink md:mt-5 md:text-3xl">
        “{BRAND_INFO.storyQuote}”
      </blockquote>
      <p className="mt-6 text-sm text-muted">— The founder, Midhula Farm Hut</p>
    </section>
  );
}
