"use client";

import { YOUTUBE_GUIDES, BRAND_INFO } from "@/data/farmData";
import { IconArrowUpRight, IconPlay } from "./ui";

const POSTERS: Record<string, string> = {
  "green-zebra-breeding": "/images/generated/alt-green-zebra.jpg",
  "moina-papaya-leaf": "/images/generated/alt-moina-live.jpg",
  "artemia-hatching": "/images/generated/alt-artemia-feeds.jpg",
};

export function Guides({ all = false }: { all?: boolean }) {
  const list = all ? YOUTUBE_GUIDES : YOUTUBE_GUIDES.slice(0, 3);

  return (
    <section id="guides" className="mx-auto max-w-[1180px] px-3 py-8 md:px-8 md:py-12">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-display text-[1.65rem] font-extrabold tracking-tight md:text-3xl">
            Free Malayalam Fish Guides
          </h2>
          <p className="mt-2 max-w-xl text-sm text-muted">
            {BRAND_INFO.social.youtube.videos} videos watched by {BRAND_INFO.social.youtube.subscribers}{" "}
            subscribers on {BRAND_INFO.social.youtube.handle}.
          </p>
        </div>
        <a
          href={BRAND_INFO.social.youtube.url}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border border-line bg-white px-4 text-sm font-semibold text-navy"
        >
          YouTube Channel
          <IconArrowUpRight className="size-3.5" />
        </a>
      </div>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((guide) => {
          const poster = POSTERS[guide.id] ?? `https://i.ytimg.com/vi/${guide.videoId}/hqdefault.jpg`;
          return (
            <a
              key={guide.id}
              href={guide.url}
              target="_blank"
              rel="noreferrer"
              className="group overflow-hidden rounded-2xl md:rounded-3xl"
            >
              <div className="relative aspect-video overflow-hidden bg-soft">
                <img loading="lazy" decoding="async" src={poster} alt="" className="h-full w-full object-cover" />
                <span className="absolute inset-0 grid place-items-center">
                  <span className="grid size-12 place-items-center rounded-full bg-white text-navy shadow">
                    <IconPlay className="size-5" />
                  </span>
                </span>
              </div>
              <div className="pt-3">
                <h3 className="font-display text-[15px] font-bold leading-snug md:text-base">
                  {guide.title} ({guide.viewsLabel})
                </h3>
                <p className="mt-1 text-[13px] leading-relaxed text-muted">{guide.summary}</p>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
}
