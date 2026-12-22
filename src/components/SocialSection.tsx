import Image from "next/image";
import { BRAND_INFO, COMMUNITY_HIGHLIGHTS } from "@/data/farmData";
import {
  ArrowUpRightIcon,
  ExternalLinkIcon,
  FacebookIcon,
  InstagramIcon,
  YouTubeIcon,
} from "./Icons";
import { Reveal } from "./ShapeUI";
import { YouTubeThumb } from "./YouTubeThumb";

export function SocialSection() {
  return (
    <section
      id="community"
      className="scroll-mt-20 px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
    >
      <div className="mx-auto max-w-[1380px]">
        <Reveal>
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Social Community
            </p>
            <h2 className="mt-2 text-[clamp(1.95rem,4.3vw,3.75rem)] font-medium leading-[1.0] tracking-[-0.04em] text-[var(--text-main)]">
              Follow farm life across our{" "}
              <span className="font-serif italic font-normal">
                official channels
              </span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
              Daily breeding tank updates, community offers, and aquarium tips
              across YouTube, Instagram, and Facebook.
            </p>
          </div>
        </Reveal>

        {/* Official Channel Follow Row */}
        <div className="mt-7 grid grid-cols-1 gap-3 sm:mt-8 md:grid-cols-3 md:gap-4">
          <a
            href={BRAND_INFO.social.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="FOLLOW"
            className="group flex min-h-[44px] items-center justify-between gap-3 rounded-[24px] border border-[var(--border-subtle)] bg-[var(--surface-card)] p-5 transition-all duration-350 ease-shape hover:-translate-y-0.5 hover:border-[#d0ff71]"
          >
            <div className="flex min-w-0 items-center gap-3.5">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--surface-muted)] text-[var(--text-main)] transition-colors duration-300 group-hover:bg-[#d0ff71] group-hover:text-[#0b0d0c]">
                <InstagramIcon className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-base font-medium tracking-[-0.02em] text-[var(--text-main)] sm:text-lg">
                  Instagram
                </p>
                <p className="truncate font-mono text-xs text-[var(--text-muted)]">
                  {BRAND_INFO.social.instagram.followers} followers ·{" "}
                  {BRAND_INFO.social.instagram.posts} posts
                </p>
              </div>
            </div>
            <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform duration-300 group-hover:rotate-45 group-hover:text-[var(--text-main)]" />
          </a>

          <a
            href={BRAND_INFO.social.youtube.url}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="SUBSCRIBE"
            className="group flex min-h-[44px] items-center justify-between gap-3 rounded-[24px] border border-[var(--border-subtle)] bg-[var(--surface-card)] p-5 transition-all duration-350 ease-shape hover:-translate-y-0.5 hover:border-[#d0ff71]"
          >
            <div className="flex min-w-0 items-center gap-3.5">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--surface-muted)] text-[var(--text-main)] transition-colors duration-300 group-hover:bg-[#d0ff71] group-hover:text-[#0b0d0c]">
                <YouTubeIcon className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-base font-medium tracking-[-0.02em] text-[var(--text-main)] sm:text-lg">
                  YouTube
                </p>
                <p className="truncate font-mono text-xs text-[var(--text-muted)]">
                  {BRAND_INFO.social.youtube.subscribers} subscribers ·{" "}
                  {BRAND_INFO.social.youtube.videos} videos
                </p>
              </div>
            </div>
            <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform duration-300 group-hover:rotate-45 group-hover:text-[var(--text-main)]" />
          </a>

          <a
            href={BRAND_INFO.social.facebook.url}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="FOLLOW"
            className="group flex min-h-[44px] items-center justify-between gap-3 rounded-[24px] border border-[var(--border-subtle)] bg-[var(--surface-card)] p-5 transition-all duration-350 ease-shape hover:-translate-y-0.5 hover:border-[#d0ff71]"
          >
            <div className="flex min-w-0 items-center gap-3.5">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--surface-muted)] text-[var(--text-main)] transition-colors duration-300 group-hover:bg-[#d0ff71] group-hover:text-[#0b0d0c]">
                <FacebookIcon className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-base font-medium tracking-[-0.02em] text-[var(--text-main)] sm:text-lg">
                  Facebook
                </p>
                <p className="truncate font-mono text-xs text-[var(--text-muted)]">
                  {BRAND_INFO.social.facebook.followers} followers · Farm reels
                </p>
              </div>
            </div>
            <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform duration-300 group-hover:rotate-45 group-hover:text-[var(--text-main)]" />
          </a>
        </div>

        <p className="mt-8 font-mono text-xs text-[var(--text-muted)] md:hidden">
          Swipe for community updates →
        </p>

        {/* Curated Community Highlights — Mobile Swipe Rail / Desktop 3-Column Grid */}
        <div className="scrollbar-none -mx-4 mt-3 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:mt-12 md:grid md:grid-cols-2 md:gap-x-8 md:gap-y-12 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3">
          {COMMUNITY_HIGHLIGHTS.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="OPEN"
              className="group flex w-[82vw] max-w-[320px] shrink-0 snap-start flex-col md:w-auto md:max-w-none md:shrink"
            >
              <div
                className={`relative w-full overflow-hidden rounded-[24px] bg-[#0b0d0c] ${
                  item.videoId ? "aspect-video" : "aspect-[16/10]"
                }`}
              >
                {item.videoId ? (
                  <YouTubeThumb
                    videoId={item.videoId}
                    alt={item.title}
                    fallbackImage={item.fallbackImage}
                  />
                ) : (
                  <Image
                    src={item.fallbackImage}
                    alt={item.fallbackImageAlt}
                    fill
                    quality={80}
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="dual-wipe-base object-cover"
                  />
                )}
              </div>

              <div className="flex flex-1 flex-col pt-4">
                {/* Platform metadata row safely below the thumbnail (never occludes text) */}
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[var(--text-muted)]">
                  <span className="rounded-full bg-[var(--surface-muted)] px-2.5 py-0.5 font-medium text-[var(--text-main)]">
                    {item.platform}
                  </span>
                  {item.isRepresentativeVisual && (
                    <span>Representative visual</span>
                  )}
                </div>

                <h3 className="mt-2.5 text-lg font-medium leading-snug tracking-[-0.02em] text-[var(--text-main)] sm:text-xl">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                  {item.excerpt}
                </p>
                <div className="mt-auto flex items-center gap-1.5 pt-4 text-xs font-semibold text-[var(--text-main)]">
                  <span>{item.ctaLabel}</span>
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
