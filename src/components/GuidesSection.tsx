import { BRAND_INFO, YOUTUBE_GUIDES } from "@/data/farmData";
import { ExternalLinkIcon, PlayIcon, YouTubeIcon } from "./Icons";
import { YouTubeThumb } from "./YouTubeThumb";

export function GuidesSection() {
  return (
    <section
      id="guides"
      className="scroll-mt-20 bg-cream-alt/65 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-mono font-medium uppercase tracking-widest text-coral">
              Fish Care Guides · YouTube
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-teal-abyss sm:text-4xl">
              Learn Breeding &amp; Fish Care Directly from the Farm
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">
              Explore verified Malayalam tutorials from our{" "}
              <span className="font-semibold text-teal-abyss">
                {BRAND_INFO.social.youtube.handle}
              </span>{" "}
              channel ({BRAND_INFO.social.youtube.subscribers} subscribers ·{" "}
              {BRAND_INFO.social.youtube.videos} videos) covering breeding,
              live feeds, and beginner tank care.
            </p>
          </div>

          <a
            href={BRAND_INFO.social.youtube.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2.5 rounded-full bg-teal-abyss px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-teal-deep"
          >
            <YouTubeIcon className="h-5 w-5 text-coral" />
            <span>Visit YouTube Channel</span>
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {YOUTUBE_GUIDES.map((guide) => (
            <a
              key={guide.id}
              href={guide.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col overflow-hidden rounded-3xl border border-border-sand bg-white shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
            >
              {/* 16:9 YouTube Thumbnail with clean Play badge */}
              <div className="relative aspect-video w-full overflow-hidden bg-teal-abyss">
                <YouTubeThumb
                  videoId={guide.videoId}
                  alt={guide.title}
                  fallbackImage="/images/previews/hero-aquatic.jpg"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/15"
                />

                <span className="absolute left-3.5 top-3.5 rounded-full bg-cream/95 px-3 py-1 text-xs font-semibold text-teal-abyss shadow-xs">
                  {guide.topic}
                </span>

                <span className="absolute bottom-3 left-3.5 rounded-full bg-black/75 px-2.5 py-0.5 font-mono text-[11px] font-medium text-white">
                  {guide.viewsLabel}
                </span>

                <span
                  aria-hidden="true"
                  className="absolute right-3.5 bottom-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-coral text-white shadow-md transition-transform duration-300 group-hover:scale-110"
                >
                  <PlayIcon className="ml-0.5 h-4 w-4" />
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-serif text-xl font-semibold leading-snug text-teal-abyss group-hover:text-coral transition-colors">
                  {guide.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {guide.summary}
                </p>
                <p
                  className="mt-3 line-clamp-1 font-mono text-[11px] text-ink-muted/80"
                  title={guide.originalTitle}
                >
                  {guide.originalTitle}
                </p>

                <div className="mt-auto flex items-center gap-1.5 pt-4 text-xs font-semibold text-teal-deep">
                  <span>Watch on YouTube</span>
                  <ExternalLinkIcon className="h-3.5 w-3.5" />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
