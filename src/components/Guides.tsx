"use client";

import { YOUTUBE_GUIDES, BRAND_INFO } from "@/data/farmData";
import { IconPlay } from "./ui";

export function Guides() {
  return (
    <section id="guides" className="mx-auto max-w-[1180px] px-4 py-10 md:px-8 md:py-12">
      <div className="flex items-end justify-between gap-4">
        <h2 className="font-display text-[1.65rem] font-extrabold tracking-tight md:text-3xl">
          Learn in Malayalam
        </h2>
        <a
          href={BRAND_INFO.social.youtube.url}
          target="_blank"
          rel="noreferrer"
          className="shrink-0 text-sm font-semibold text-navy"
        >
          All 729
        </a>
      </div>
      <div className="no-scrollbar -mx-4 mt-6 flex gap-3 overflow-x-auto px-4 pb-2 snap-x snap-mandatory md:mx-0 md:mt-8 md:grid md:grid-cols-2 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3">
        {YOUTUBE_GUIDES.slice(0, 6).map((guide) => (
          <a
            key={guide.id}
            href={guide.url}
            target="_blank"
            rel="noreferrer"
            className="w-[78%] shrink-0 snap-start overflow-hidden rounded-2xl bg-white shadow-sm md:w-auto md:rounded-3xl md:transition-transform md:duration-500 md:hover:-translate-y-1.5"
          >
            <div className="relative aspect-video bg-soft">
              <img
                src={`https://i.ytimg.com/vi/${guide.videoId}/hqdefault.jpg`}
                alt={guide.originalTitle}
                className="h-full w-full object-cover md:transition-transform md:duration-700 md:group-hover:scale-105"
              />
              <span className="absolute inset-0 grid place-items-center">
                <span className="grid size-11 place-items-center rounded-full bg-white text-navy shadow md:size-12">
                  <IconPlay className="size-5" />
                </span>
              </span>
            </div>
            <div className="p-3.5 md:p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-lagoon">{guide.topic}</p>
              <h3 className="mt-1 line-clamp-2 font-display text-[15px] font-bold leading-snug md:text-base">
                {guide.title}
              </h3>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
