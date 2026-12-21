import Image from "next/image";
import { BRAND_INFO, COMMUNITY_HIGHLIGHTS } from "@/data/farmData";
import {
  ExternalLinkIcon,
  FacebookIcon,
  InstagramIcon,
  YouTubeIcon,
} from "./Icons";
import { YouTubeThumb } from "./YouTubeThumb";

export function SocialSection() {
  return (
    <section id="community" className="scroll-mt-20 bg-cream py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-mono font-medium uppercase tracking-widest text-coral">
            Social Community
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-teal-abyss sm:text-4xl">
            Follow Farm Life Across Our Official Channels
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-muted">
            Daily breeding tank updates, community offers, and aquarium tips
            across YouTube, Instagram, and Facebook — every card below links to
            its original verified post or channel.
          </p>
        </div>

        {/* Official Channel Follow Row */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          <a
            href={BRAND_INFO.social.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-4 rounded-2xl border border-border-sand bg-white p-5 transition-colors hover:border-coral/40"
          >
            <div className="flex items-center gap-3.5">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-coral/10 text-coral">
                <InstagramIcon className="h-5 w-5" />
              </span>
              <div>
                <p className="font-serif text-lg font-semibold text-teal-abyss">
                  Instagram
                </p>
                <p className="text-xs text-ink-muted">
                  {BRAND_INFO.social.instagram.handle} ·{" "}
                  {BRAND_INFO.social.instagram.followers} followers
                </p>
              </div>
            </div>
            <ExternalLinkIcon className="h-4 w-4 shrink-0 text-ink-muted" />
          </a>

          <a
            href={BRAND_INFO.social.youtube.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-4 rounded-2xl border border-border-sand bg-white p-5 transition-colors hover:border-teal-mid/45"
          >
            <div className="flex items-center gap-3.5">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-teal-abyss/10 text-teal-abyss">
                <YouTubeIcon className="h-5 w-5" />
              </span>
              <div>
                <p className="font-serif text-lg font-semibold text-teal-abyss">
                  YouTube
                </p>
                <p className="text-xs text-ink-muted">
                  {BRAND_INFO.social.youtube.handle} ·{" "}
                  {BRAND_INFO.social.youtube.subscribers} subscribers
                </p>
              </div>
            </div>
            <ExternalLinkIcon className="h-4 w-4 shrink-0 text-ink-muted" />
          </a>

          <a
            href={BRAND_INFO.social.facebook.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-4 rounded-2xl border border-border-sand bg-white p-5 transition-colors hover:border-forest/45"
          >
            <div className="flex items-center gap-3.5">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-forest/10 text-forest">
                <FacebookIcon className="h-5 w-5" />
              </span>
              <div>
                <p className="font-serif text-lg font-semibold text-teal-abyss">
                  Facebook
                </p>
                <p className="text-xs text-ink-muted">
                  Midhula Farm Hut · {BRAND_INFO.social.facebook.followers}{" "}
                  followers
                </p>
              </div>
            </div>
            <ExternalLinkIcon className="h-4 w-4 shrink-0 text-ink-muted" />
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
              className="group flex flex-col overflow-hidden rounded-3xl border border-border-sand bg-white shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-teal-abyss">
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
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                )}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-teal-abyss/75 via-transparent to-black/15"
                />
                <span className="absolute left-3.5 top-3.5 rounded-full bg-cream/95 px-3 py-1 text-xs font-semibold text-teal-abyss">
                  {item.platform}
                </span>
                {item.isRepresentativeVisual && (
                  <span className="absolute bottom-2.5 left-3.5 rounded-full bg-teal-abyss/80 px-2.5 py-0.5 text-[10px] font-medium text-cream/90 backdrop-blur-sm">
                    Representative Visual · Tap for Original Post
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-serif text-lg font-semibold text-teal-abyss group-hover:text-coral transition-colors">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {item.excerpt}
                </p>
                <div className="mt-auto flex items-center gap-1.5 pt-4 text-xs font-semibold text-teal-deep">
                  <span>{item.ctaLabel}</span>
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
