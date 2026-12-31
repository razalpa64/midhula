"use client";

import { BRAND_INFO } from "@/data/farmData";

export function Story() {
  return (
    <section id="story" className="mx-auto max-w-[800px] px-5 py-16 text-center md:px-8">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Our story</p>
      <blockquote className="mt-5 font-serif text-2xl italic leading-snug text-ink md:text-3xl">
        “{BRAND_INFO.storyQuote}”
      </blockquote>
      <p className="mt-6 text-sm text-muted">— The founder, Midhula Farm Hut</p>
    </section>
  );
}
