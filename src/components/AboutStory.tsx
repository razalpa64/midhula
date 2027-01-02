"use client";

import { BRAND_INFO } from "@/data/farmData";
import { IconArrowUpRight } from "./ui";

export function AboutStory() {
  return (
    <section id="about" className="px-3 py-6 md:px-8 md:py-16">
      <div className="mx-auto grid max-w-[1180px] items-center gap-6 md:grid-cols-2 md:gap-14">
        <div className="relative overflow-hidden rounded-[22px] md:rounded-[32px]">
          <img
            loading="lazy"
            decoding="async"
            src="/images/previews/farm-sanctuary.jpg"
            alt="Shade-netted ornamental fish ponds under coconut palms at Midhula Farm Hut, Nooluvally, Thrissur"
            className="aspect-[4/3] w-full object-cover"
          />
          <div className="absolute inset-x-3 bottom-3 rounded-2xl bg-surface/90 px-3.5 py-2.5 text-[12px] font-semibold text-navy shadow-lg backdrop-blur md:inset-x-5 md:bottom-5 md:px-4 md:py-3 md:text-sm">
            Nooluvally · Chembuchira · Thrissur
          </div>
        </div>

        <div>
          <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-navy" />
            About Midhula Farm Hut
          </p>
          <h2 className="mt-2 font-display text-[1.5rem] font-extrabold leading-[1.1] tracking-tight md:text-[2.4rem]">
            Named with love in honour of Midhula.
          </h2>
          <blockquote className="mt-4 border-l-2 border-navy/20 pl-4 text-[15px] leading-relaxed text-muted md:text-base">
            “{BRAND_INFO.storyQuote}”
          </blockquote>
          <p className="mt-4 text-sm leading-relaxed text-ink">{BRAND_INFO.address}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            <a
              href={BRAND_INFO.storyQuoteUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-navy px-4 text-sm font-semibold text-on-navy"
            >
              Original post
              <IconArrowUpRight className="size-3.5" />
            </a>
            <a
              href={BRAND_INFO.founderInstagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center rounded-full border border-line bg-surface px-4 text-sm font-semibold text-navy"
            >
              Founder {BRAND_INFO.founderHandle}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
