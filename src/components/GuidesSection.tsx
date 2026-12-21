import { BRAND_INFO, YOUTUBE_GUIDES } from "@/data/farmData";
import { ExternalLinkIcon, PlayIcon, YouTubeIcon } from "./Icons";
import { CornerFillet, Reveal, ShapePillLink } from "./ShapeUI";
import { YouTubeThumb } from "./YouTubeThumb";

export function GuidesSection() {
  return (
    <section
      id="guides"
      className="scroll-mt-24 px-3 py-12 sm:px-5 sm:py-20"
    >
      <div className="mx-auto max-w-[1440px] rounded-[32px] border border-[var(--border-subtle)] bg-[var(--surface-muted)]/60 px-5 py-14 sm:rounded-[40px] sm:px-10 sm:py-20 lg:px-14">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                (05) — Fish Care Guides · YouTube
              </p>
              <h2 className="mt-2.5 text-[clamp(2.2rem,4.5vw,4.1rem)] font-medium leading-[0.97] tracking-[-0.04em] text-[var(--text-main)]">
                Learn breeding &amp; care{" "}
                <span className="font-serif italic font-normal">
                  directly from the farm
                </span>
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-muted)]">
                Explore verified Malayalam tutorials from our{" "}
                <span className="font-semibold text-[var(--text-main)]">
                  {BRAND_INFO.social.youtube.handle}
                </span>{" "}
                channel ({BRAND_INFO.social.youtube.subscribers} subscribers ·{" "}
                {BRAND_INFO.social.youtube.videos} videos) covering breeding,
                live feeds, and beginner tank care.
              </p>
            </div>

            <ShapePillLink
              href={BRAND_INFO.social.youtube.url}
              label="Visit YouTube Channel"
              variant="obsidian"
              external
              cursorText="YOUTUBE ↗"
              icon={<YouTubeIcon className="h-4 w-4" />}
            />
          </div>
        </Reveal>

        <div className="mt-11 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {YOUTUBE_GUIDES.map((guide) => (
            <a
              key={guide.id}
              href={guide.url}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="WATCH ↗"
              className="group flex flex-col overflow-hidden rounded-[26px] border border-[var(--border-subtle)] bg-[var(--surface-card)] transition-all duration-500 ease-shape hover:-translate-y-1 hover:border-[#d0ff71] hover:shadow-[0_22px_50px_-22px_rgba(0,0,0,0.22)]"
            >
              {/* 16:9 YouTube Thumbnail with Concave Cutout Play Button */}
              <div className="relative aspect-video w-full overflow-hidden bg-[#0b0d0c]">
                <YouTubeThumb
                  videoId={guide.videoId}
                  alt={guide.title}
                  fallbackImage="/images/previews/hero-aquatic.jpg"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/15"
                />

                {/* Top-Left Cutout Topic Tag */}
                <div className="absolute left-0 top-0 z-10">
                  <div className="relative rounded-br-[18px] bg-[var(--surface-card)] pb-2 pl-3.5 pr-3 pt-2 transition-colors duration-450">
                    <span className="text-[11px] font-semibold text-[var(--text-main)]">
                      {guide.topic}
                    </span>
                    <CornerFillet
                      size={16}
                      fill="var(--surface-card)"
                      className="absolute -right-[16px] top-0"
                    />
                    <CornerFillet
                      size={16}
                      fill="var(--surface-card)"
                      className="absolute -bottom-[16px] left-0"
                    />
                  </div>
                </div>

                <span className="absolute bottom-3 left-3.5 rounded-full bg-black/70 px-2.5 py-1 font-mono text-[10px] font-medium text-white backdrop-blur-sm">
                  {guide.viewsLabel}
                </span>

                {/* Bottom-Right Concave Cutout Play Disc */}
                <div className="absolute bottom-0 right-0 z-10">
                  <div className="relative rounded-tl-[22px] bg-[var(--surface-card)] pb-1.5 pl-2.5 pr-1.5 pt-2.5 transition-colors duration-450">
                    <CornerFillet
                      size={16}
                      fill="var(--surface-card)"
                      className="absolute -top-[16px] right-0 rotate-180"
                    />
                    <CornerFillet
                      size={16}
                      fill="var(--surface-card)"
                      className="absolute -left-[16px] bottom-0 rotate-180"
                    />
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#0b0d0c] text-[#d0ff71] transition-all duration-400 ease-shape group-hover:scale-105 group-hover:bg-[#d0ff71] group-hover:text-[#0b0d0c]">
                      <PlayIcon className="ml-0.5 h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-xl font-medium leading-snug tracking-[-0.025em] text-[var(--text-main)] transition-colors group-hover:text-[var(--text-main)]">
                  {guide.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                  {guide.summary}
                </p>
                <p
                  className="mt-3 line-clamp-1 font-mono text-[11px] text-[var(--text-muted)]/80"
                  title={guide.originalTitle}
                >
                  {guide.originalTitle}
                </p>

                <div className="mt-auto flex items-center justify-between border-t border-[var(--border-subtle)] pt-4 text-xs font-semibold text-[var(--text-main)]">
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
