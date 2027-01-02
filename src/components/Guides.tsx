"use client";

import Link from "next/link";
import { YOUTUBE_GUIDES, BRAND_INFO } from "@/data/farmData";
import { CATALOGUE_CATEGORIES } from "@/lib/catalogue";
import { SectionHead } from "./SectionHead";
import { IconArrowUpRight, IconPlay } from "./ui";

const POSTERS: Record<string, string> = {
  "green-zebra-breeding": "/images/generated/alt-green-zebra.jpg",
  "moina-papaya-leaf": "/images/generated/alt-moina-live.jpg",
  "artemia-hatching": "/images/generated/alt-artemia-feeds.jpg",
};

export function Guides({ all = false }: { all?: boolean }) {
  const list = all ? YOUTUBE_GUIDES : YOUTUBE_GUIDES.slice(0, 3);

  return (
    <section id="guides" className="mx-auto max-w-[1180px] px-3 py-6 md:px-8 md:py-16">
      <SectionHead
        eyebrow="Learn on YouTube"
        title="Free Malayalam Fish Guides"
        note={`${BRAND_INFO.social.youtube.videos} Malayalam guides on ${BRAND_INFO.social.youtube.handle}, with ${BRAND_INFO.social.youtube.subscribers} subscribers.`}
        action={
          <a
            href={BRAND_INFO.social.youtube.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line bg-surface px-4 text-sm font-semibold text-navy transition-colors hover:border-navy"
          >
            YouTube channel
            <IconArrowUpRight className="size-3.5" />
          </a>
        }
      />

      <div className="no-scrollbar mt-5 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 md:mt-10 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible">
        {list.map((guide) => {
          const poster = POSTERS[guide.id] ?? `https://i.ytimg.com/vi/${guide.videoId}/hqdefault.jpg`;
          const shop = CATALOGUE_CATEGORIES.filter((c) => guide.categorySlugs.includes(c.slug));
          return (
            <article
              key={guide.id}
              id={guide.id}
              className="group flex w-[78%] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-line bg-surface md:w-auto md:rounded-3xl md:transition-shadow md:duration-500 md:hover:shadow-xl md:hover:shadow-navy/10"
            >
              <a href={guide.url} target="_blank" rel="noreferrer" className="block flex-1">
                <div className="relative aspect-video overflow-hidden bg-soft">
                  <img
                    loading="lazy"
                    decoding="async"
                    width={640}
                    height={360}
                    src={poster}
                    alt=""
                    className="h-full w-full object-cover md:transition-transform md:duration-700 md:group-hover:scale-105"
                  />
                  <span className="absolute inset-0 grid place-items-center bg-scrim/10">
                    <span className="grid size-11 place-items-center rounded-full bg-surface/95 text-navy shadow-lg">
                      <IconPlay className="size-4" />
                    </span>
                  </span>
                </div>
                <div className="p-4 md:p-5">
                  <h3 className="font-display text-[15px] font-bold leading-snug md:text-base">
                    {guide.title}
                    <span className="font-medium text-muted"> · {guide.viewsLabel}</span>
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-muted">{guide.summary}</p>
                </div>
              </a>
              {shop.length > 0 ? (
                <p className="border-t border-line px-4 py-2.5 text-xs leading-relaxed text-muted md:px-5">
                  Shop:{" "}
                  {shop.map((c, i) => (
                    <span key={c.slug}>
                      {i > 0 ? " · " : ""}
                      <Link href={`/shop/${c.slug}`} className="font-semibold text-navy underline underline-offset-2">
                        {c.title}
                      </Link>
                    </span>
                  ))}
                </p>
              ) : null}
            </article>
          );
        })}
      </div>
    </section>
  );
}
