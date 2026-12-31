"use client";

import { YOUTUBE_GUIDES, BRAND_INFO } from "@/data/farmData";
import { IconPlay } from "./ui";

export function Guides() {
  return (
    <section id="guides" className="mx-auto max-w-[1180px] px-5 py-12 md:px-8">
      <div className="flex items-end justify-between gap-4">
        <h2 className="font-display text-2xl font-extrabold tracking-tight md:text-3xl">
          Learn in Malayalam
        </h2>
        <a
          href={BRAND_INFO.social.youtube.url}
          target="_blank"
          rel="noreferrer"
          className="text-sm font-semibold text-navy"
        >
          All 729 guides
        </a>
      </div>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {YOUTUBE_GUIDES.slice(0, 6).map((guide) => (
          <a
            key={guide.id}
            href={guide.url}
            target="_blank"
            rel="noreferrer"
            className="group overflow-hidden rounded-3xl bg-white shadow-sm transition-transform duration-500 hover:-translate-y-1.5"
          >
            <div className="relative aspect-video bg-soft">
              <img
                src={`https://i.ytimg.com/vi/${guide.videoId}/hqdefault.jpg`}
                alt={guide.originalTitle}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute inset-0 grid place-items-center">
                <span className="grid size-12 place-items-center rounded-full bg-white text-navy shadow">
                  <IconPlay className="size-5" />
                </span>
              </span>
            </div>
            <div className="p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-lagoon">{guide.topic}</p>
              <h3 className="mt-1 font-display text-base font-bold leading-snug">{guide.title}</h3>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
