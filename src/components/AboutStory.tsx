"use client";

import { BRAND_INFO } from "@/data/farmData";
import { IconArrowUpRight } from "./ui";

export function AboutStory() {
  return (
    <section id="about" className="px-3 py-8 md:px-8 md:py-16">
      <div className="mx-auto grid max-w-[1180px] items-center gap-8 md:grid-cols-2 md:gap-12">
        <div className="overflow-hidden rounded-[22px] md:rounded-[28px]">
          <img loading="lazy" decoding="async"
            src="/images/previews/farm-sanctuary.jpg"
            alt="Shade-netted ornamental fish ponds under coconut palms at Midhula Farm Hut, Nooluvally, Thrissur"
            className="aspect-[4/3] w-full object-cover"
          />
        </div>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">
            About Midhula Farm Hut
          </p>
          <h2 className="mt-2 font-display text-[1.65rem] font-extrabold tracking-tight md:text-[2.15rem] md:leading-tight">
            Named with love in honour of Midhula.
          </h2>
          <blockquote className="mt-4 text-[15px] leading-relaxed text-muted md:text-base">
            “{BRAND_INFO.storyQuote}”
          </blockquote>
          <p className="mt-4 text-sm leading-relaxed text-ink">{BRAND_INFO.address}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            <a
              href={BRAND_INFO.storyQuoteUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-navy px-4 text-sm font-semibold text-white"
            >
              Original Post
              <IconArrowUpRight className="size-3.5" />
            </a>
            <a
              href={BRAND_INFO.founderInstagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center rounded-full border border-line bg-white px-4 text-sm font-semibold text-navy"
            >
              Founder {BRAND_INFO.founderHandle}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
