"use client";

import { YOUTUBE_GUIDES, BRAND_INFO } from "@/data/farmData";
import { IconPlay } from "./ui";

export function Guides() {
  return (
    <section id="guides" className="px-4 py-12 md:px-12 md:py-16">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-muted">Guides</p>
          <h2 className="mt-3 font-serif text-[clamp(2rem,5vw,3.6rem)] leading-[0.95]">
            Learn in Malayalam
          </h2>
        </div>
        <a
          href={BRAND_INFO.social.youtube.url}
          target="_blank"
          rel="noreferrer"
          className="shrink-0 text-sm font-semibold text-ink underline underline-offset-4"
        >
          All 729
        </a>
      </div>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {YOUTUBE_GUIDES.slice(0, 6).map((guide) => (
          <a
            key={guide.id}
            href={guide.url}
            target="_blank"
            rel="noreferrer"
            className="group overflow-hidden rounded-3xl bg-card"
          >
            <div className="relative aspect-video bg-soft">
              <img
                src={`https://i.ytimg.com/vi/${guide.videoId}/hqdefault.jpg`}
                alt={guide.originalTitle}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute inset-0 grid place-items-center">
                <span className="grid size-12 place-items-center rounded-full bg-page text-ink shadow">
                  <IconPlay className="size-5" />
                </span>
              </span>
            </div>
            <div className="p-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-lagoon">{guide.topic}</p>
              <h3 className="mt-1 font-serif text-xl leading-snug">{guide.title}</h3>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
