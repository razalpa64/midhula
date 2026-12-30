"use client";

import { YOUTUBE_GUIDES } from "@/data/farmData";
import { IconArrowUpRight, IconPlay, Reveal, SectionHeader, Tilt } from "./ui";

export function Guides() {
  return (
    <section id="guides" className="relative px-5 py-28 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeader
            index="08"
            label="Guides"
            title={
              <>
                Learn in <span className="font-serif italic font-normal normal-case tracking-normal text-lime">Malayalam.</span>
              </>
            }
            description="729 free guides on @Midhula_Farm_Hut — breeding, tank builds, live-feed cultures and honest buying advice."
          />
          <Reveal delay={0.2}>
            <a
              href="https://www.youtube.com/channel/UCUtYMR_G5RFADsxhUkESfoQ"
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-fog transition-colors hover:text-lime"
            >
              All 729 guides
              <IconArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {YOUTUBE_GUIDES.map((guide, i) => (
            <Reveal key={guide.id} delay={(i % 3) * 0.08}>
              <a
                href={guide.url}
                target="_blank"
                rel="noreferrer"
                className="group block"
                data-cursor="Play"
              >
                <Tilt max={4} className="relative">
                  <div className="relative aspect-video overflow-hidden rounded-2xl border border-line bg-moss transition-colors duration-500 group-hover:border-lime/40">
                    <img
                      src={`https://i.ytimg.com/vi/${guide.videoId}/hqdefault.jpg`}
                      alt={guide.originalTitle}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-shape group-hover:scale-[1.06]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-abyss/80 via-transparent to-transparent" />
                    <div className="absolute inset-0 grid place-items-center">
                      <span className="grid size-14 place-items-center rounded-full bg-lime text-abyss shadow-[0_10px_40px_-8px_rgba(208,255,113,0.6)] transition-transform duration-500 group-hover:scale-110">
                        <IconPlay className="size-5" />
                      </span>
                    </div>
                    <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em]">
                      <span className="rounded-full bg-abyss/70 px-2.5 py-1 text-lime backdrop-blur">
                        {guide.topic}
                      </span>
                      <span className="text-cream/80">{guide.viewsLabel}</span>
                    </div>
                  </div>
                </Tilt>
                <h3 className="mt-4 text-base font-semibold leading-snug text-cream transition-colors duration-300 group-hover:text-lime">
                  {guide.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-fog">{guide.summary}</p>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
