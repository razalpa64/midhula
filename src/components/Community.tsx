"use client";

import { COMMUNITY_HIGHLIGHTS } from "@/data/farmData";
import { Counter, IconArrowUpRight, Reveal, SectionHeader } from "./ui";

const SOCIAL_STATS = [
  { value: 91.6, decimals: 1, suffix: "K", label: "YouTube subscribers" },
  { value: 729, decimals: 0, suffix: "", label: "Video guides" },
  { value: 28.7, decimals: 1, suffix: "K+", label: "Instagram followers" },
  { value: 28, decimals: 0, suffix: "K+", label: "Facebook followers" },
  { value: 1591, decimals: 0, suffix: "", label: "Instagram posts" },
];

export function Community() {
  return (
    <section id="community" className="relative px-5 py-28 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1440px]">
        <SectionHeader
          index="10"
          label="Community"
          title={
            <>
              91.6K strong <span className="text-outline">&amp; growing.</span>
            </>
          }
          description="Farm updates, breeding breakdowns and honest tank talk — the largest Malayalam ornamental-fish community we know."
        />

        <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-3 lg:grid-cols-5">
          {SOCIAL_STATS.map((stat, i) => (
            <div key={stat.label} className="bg-pond p-6 md:p-7">
              <Reveal delay={i * 0.05}>
                <div className="font-display text-3xl font-black tracking-tight text-lime md:text-4xl">
                  <Counter to={stat.value} decimals={stat.decimals} suffix={stat.suffix} />
                </div>
                <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-fog">
                  {stat.label}
                </div>
              </Reveal>
            </div>
          ))}
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {COMMUNITY_HIGHLIGHTS.map((post, i) => (
            <Reveal key={post.id} delay={(i % 3) * 0.07}>
              <a
                href={post.url}
                target="_blank"
                rel="noreferrer"
                className="group flex h-full flex-col rounded-3xl border border-line bg-pond p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-lime/40 hover:bg-moss"
                data-cursor="Open"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full border border-lime/30 bg-lime/10 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-lime">
                    {post.platform}
                  </span>
                  <IconArrowUpRight className="size-4 text-fog transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lime" />
                </div>
                <h3 className="mt-5 text-lg font-semibold leading-snug text-cream">
                  {post.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-fog">{post.excerpt}</p>
                <span className="mt-5 font-mono text-[10px] uppercase tracking-[0.18em] text-lime">
                  {post.ctaLabel} →
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
