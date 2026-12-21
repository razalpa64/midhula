import Image from "next/image";
import { BRAND_INFO, COMMUNITY_HIGHLIGHTS } from "@/data/farmData";
import {
  ArrowUpRightIcon,
  ExternalLinkIcon,
  FacebookIcon,
  InstagramIcon,
  YouTubeIcon,
} from "./Icons";
import { CornerFillet, Reveal } from "./ShapeUI";
import { YouTubeThumb } from "./YouTubeThumb";

export function SocialSection() {
  return (
    <section
      id="community"
      className="scroll-mt-24 px-3 py-14 sm:px-5 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
              (06) — Social Community
            </p>
            <h2 className="mt-2.5 text-[clamp(2.2rem,4.5vw,4.1rem)] font-medium leading-[0.97] tracking-[-0.04em] text-[var(--text-main)]">
              Follow farm life across our{" "}
              <span className="font-serif italic font-normal">
                official channels
              </span>
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-muted)]">
              Daily breeding tank updates, community offers, and aquarium tips
              across YouTube, Instagram, and Facebook — every card below links
              to its original verified post or channel.
            </p>
          </div>
        </Reveal>

        {/* Official Channel Follow Row */}
        <div className="mt-9 grid grid-cols-1 gap-4 md:grid-cols-3">
          <a
            href={BRAND_INFO.social.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="FOLLOW ↗"
            className="group flex items-center justify-between gap-4 rounded-[24px] border border-[var(--border-subtle)] bg-[var(--surface-card)] p-5 transition-all duration-400 ease-shape hover:-translate-y-0.5 hover:border-[#d0ff71]"
          >
            <div className="flex items-center gap-4">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--surface-muted)] text-[var(--text-main)] transition-colors duration-300 group-hover:bg-[#d0ff71] group-hover:text-[#0b0d0c]">
                <InstagramIcon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-lg font-medium tracking-[-0.02em] text-[var(--text-main)]">
                  Instagram
                </p>
                <p className="font-mono text-[11px] text-[var(--text-muted)]">
                  {BRAND_INFO.social.instagram.handle} ·{" "}
                  {BRAND_INFO.social.instagram.followers} ·{" "}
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
            data-cursor="SUBSCRIBE ↗"
            className="group flex items-center justify-between gap-4 rounded-[24px] border border-[var(--border-subtle)] bg-[var(--surface-card)] p-5 transition-all duration-400 ease-shape hover:-translate-y-0.5 hover:border-[#d0ff71]"
          >
            <div className="flex items-center gap-4">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--surface-muted)] text-[var(--text-main)] transition-colors duration-300 group-hover:bg-[#d0ff71] group-hover:text-[#0b0d0c]">
                <YouTubeIcon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-lg font-medium tracking-[-0.02em] text-[var(--text-main)]">
                  YouTube
                </p>
                <p className="font-mono text-[11px] text-[var(--text-muted)]">
                  {BRAND_INFO.social.youtube.handle} ·{" "}
                  {BRAND_INFO.social.youtube.subscribers} subscribers
                </p>
              </div>
            </div>
            <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform duration-300 group-hover:rotate-45 group-hover:text-[var(--text-main)]" />
          </a>

          <a
            href={BRAND_INFO.social.facebook.url}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="FOLLOW ↗"
            className="group flex items-center justify-between gap-4 rounded-[24px] border border-[var(--border-subtle)] bg-[var(--surface-card)] p-5 transition-all duration-400 ease-shape hover:-translate-y-0.5 hover:border-[#d0ff71]"
          >
            <div className="flex items-center gap-4">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--surface-muted)] text-[var(--text-main)] transition-colors duration-300 group-hover:bg-[#d0ff71] group-hover:text-[#0b0d0c]">
                <FacebookIcon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-lg font-medium tracking-[-0.02em] text-[var(--text-main)]">
                  Facebook
                </p>
                <p className="font-mono text-[11px] text-[var(--text-muted)]">
                  Midhula Farm Hut · {BRAND_INFO.social.facebook.followers}{" "}
                  followers
                </p>
              </div>
            </div>
            <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform duration-300 group-hover:rotate-45 group-hover:text-[var(--text-main)]" />
          </a>
        </div>

        {/* Curated Community Highlights Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {COMMUNITY_HIGHLIGHTS.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="OPEN ↗"
              className="group flex flex-col overflow-hidden rounded-[26px] border border-[var(--border-subtle)] bg-[var(--surface-card)] transition-all duration-500 ease-shape hover:-translate-y-1 hover:border-[#d0ff71] hover:shadow-[0_22px_50px_-22px_rgba(0,0,0,0.22)]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0b0d0c]">
                {item.videoId ? (
                  <YouTubeThumb
                    videoId={item.videoId}
                    alt={item.title}
                    fallbackImage={item.fallbackImage}
                  />
                ) : (
                  <Image
                    src={item.fallbackImage}
                    alt={item.title}
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="dual-wipe-base object-cover"
                  />
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/15"
                />

                {/* Top-Left Cutout Platform Tag */}
                <div className="absolute left-0 top-0 z-10">
                  <div className="relative rounded-br-[18px] bg-[var(--surface-card)] pb-2 pl-3.5 pr-3 pt-2 transition-colors duration-450">
                    <span className="text-[11px] font-semibold text-[var(--text-main)]">
                      {item.platform}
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

                {item.isRepresentativeVisual && (
                  <span className="absolute bottom-2.5 left-3.5 rounded-full bg-black/65 px-2.5 py-0.5 font-mono text-[10px] text-white/90 backdrop-blur-sm">
                    Representative Visual · Tap for Original Post
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-xl font-medium leading-snug tracking-[-0.025em] text-[var(--text-main)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                  {item.excerpt}
                </p>
                <div className="mt-auto flex items-center justify-between border-t border-[var(--border-subtle)] pt-4 text-xs font-semibold text-[var(--text-main)]">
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
