import { BRAND_INFO, YOUTUBE_GUIDES } from "@/data/farmData";
import { ExternalLinkIcon, PlayIcon, YouTubeIcon } from "./Icons";
import { CornerFillet, Reveal, ShapePillLink } from "./ShapeUI";
import { YouTubeThumb } from "./YouTubeThumb";

export function GuidesSection() {
  return (
    <section
      id="guides"
      className="scroll-mt-20 px-3 py-6 sm:px-6 sm:py-10 lg:px-8"
    >
      <div className="mx-auto max-w-[1380px] overflow-hidden rounded-[26px] border border-[var(--border-subtle)] bg-[var(--guide-panel)] px-5 py-10 sm:rounded-[36px] sm:px-10 sm:py-14 lg:px-14">
        <Reveal>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Fish Care Guides · YouTube
              </p>
              <h2 className="mt-2 text-[clamp(1.95rem,4.3vw,3.7rem)] font-medium leading-[1.0] tracking-[-0.04em] text-[var(--text-main)]">
                Learn breeding &amp; care{" "}
                <span className="font-serif italic font-normal">
                  directly from the farm
                </span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                Explore verified Malayalam tutorials from our{" "}
                <span className="font-semibold text-[var(--text-main)]">
                  {BRAND_INFO.social.youtube.handle}
                </span>{" "}
                channel ({BRAND_INFO.social.youtube.subscribers} subscribers ·{" "}
                {BRAND_INFO.social.youtube.videos} videos).
              </p>
            </div>

            <ShapePillLink
              href={BRAND_INFO.social.youtube.url}
              label="Visit YouTube Channel"
              variant="obsidian"
              external
              cursorText="YOUTUBE"
              className="w-full sm:w-auto"
              icon={<YouTubeIcon className="h-4 w-4" />}
            />
          </div>
        </Reveal>

        <p className="mt-6 font-mono text-xs text-[var(--text-muted)] md:hidden">
          Swipe for more guides →
        </p>

        <div className="scrollbar-none -mx-5 mt-3 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:mt-10 md:grid md:grid-cols-2 md:gap-x-7 md:gap-y-10 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3">
          {YOUTUBE_GUIDES.map((guide) => (
            <a
              key={guide.id}
              href={guide.url}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="WATCH"
              className="group flex w-[84vw] max-w-[330px] shrink-0 snap-start flex-col md:w-auto md:max-w-none md:shrink"
            >
              {/* Strictly 16:9 YouTube Thumbnail — zero crop on baked-in text */}
              <div className="relative aspect-video w-full overflow-hidden rounded-[22px] bg-[#0b0d0c]">
                <YouTubeThumb
                  videoId={guide.videoId}
                  alt={guide.title}
                  fallbackImage="/images/previews/hero-aquatic.jpg"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent"
                />

                {/* Seamless Concave Cutout Play Disc matching --guide-panel */}
                <div className="absolute bottom-0 right-0 z-10">
                  <div className="relative rounded-tl-[22px] bg-[var(--guide-panel)] pb-1.5 pl-2.5 pr-1.5 pt-2.5 transition-colors duration-400">
                    <CornerFillet
                      size={16}
                      fill="var(--guide-panel)"
                      className="absolute -top-[16px] right-0 rotate-180"
                    />
                    <CornerFillet
                      size={16}
                      fill="var(--guide-panel)"
                      className="absolute -left-[16px] bottom-0 rotate-180"
                    />
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#0b0d0c] text-[#d0ff71] transition-all duration-350 ease-shape group-hover:scale-105 group-hover:bg-[#d0ff71] group-hover:text-[#0b0d0c]">
                      <PlayIcon className="ml-0.5 h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-1 flex-col pt-4">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[var(--text-muted)]">
                  <span className="font-semibold text-[var(--text-main)]">
                    {guide.topic}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{guide.viewsLabel}</span>
                </div>

                <h3 className="mt-2 text-lg font-medium leading-snug tracking-[-0.02em] text-[var(--text-main)] sm:text-xl">
                  {guide.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                  {guide.summary}
                </p>

                {/* Crisp Malayalam Title (Noto Sans Malayalam renders with zero tofu boxes) */}
                <p
                  lang="ml"
                  className="mt-2.5 line-clamp-1 text-xs text-[var(--text-muted)]"
                  title={guide.originalTitle}
                >
                  {guide.originalTitle}
                </p>

                {/* Clean Curated Hashtag Pills */}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {guide.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[var(--page-bg)] px-2.5 py-1 font-mono text-xs text-[var(--text-muted)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex items-center gap-1.5 pt-4 text-xs font-semibold text-[var(--text-main)]">
                  <span>Watch on YouTube</span>
                  <ExternalLinkIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
