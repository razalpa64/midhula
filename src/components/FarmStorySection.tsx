import Image from "next/image";
import { BRAND_INFO } from "@/data/farmData";
import {
  ArrowUpRightIcon,
  ExternalLinkIcon,
  InstagramIcon,
  MapPinIcon,
} from "./Icons";
import { Reveal, ShapePillLink } from "./ShapeUI";

const STORY_PILLARS = [
  {
    label: "Location",
    value: "Mupliyam–Chembuchira Road, Nooluvally, Thrissur – 680684",
  },
  {
    label: "Focus",
    value:
      "Ornamental & edible fish breeding paired with practical fisheries and aquaculture guidance",
  },
  {
    label: "Water & Live Feeds",
    value:
      "Clean water conditioning, hardy locally bred varieties, and natural Moina & Artemia cultures shared in Malayalam with 91.6K+ YouTube subscribers",
  },
] as const;

export function FarmStorySection() {
  return (
    <section
      id="our-farm"
      className="scroll-mt-20 px-3 py-6 sm:px-6 sm:py-10 lg:px-8"
    >
      <div className="mx-auto max-w-[1380px] overflow-hidden rounded-[26px] bg-[#0b0d0c] px-5 py-10 text-[#f4f5f2] sm:rounded-[36px] sm:px-10 sm:py-14 lg:px-16 lg:py-18">
        {/* 1. Monumental Opening Chapter Header */}
        <Reveal>
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-8 lg:flex-row lg:items-end lg:pb-10">
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#d0ff71] sm:text-[11px]">
                <MapPinIcon className="h-3.5 w-3.5" />
                <span>Our Farm Story · Nooluvally, Thrissur</span>
              </p>
              <h2 className="mt-3 text-[clamp(2.1rem,4.8vw,4.3rem)] font-medium leading-[0.96] tracking-[-0.04em] text-white">
                Built from passion, named in honour of{" "}
                <span className="font-serif italic font-normal text-[#d0ff71]">
                  Midhula
                </span>
              </h2>
            </div>

            <a
              href={BRAND_INFO.storyQuoteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex w-fit shrink-0 items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-white/70 transition-colors hover:text-[#d0ff71]"
            >
              <span>Official Origin Post</span>
              <ExternalLinkIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </Reveal>

        {/* 2. Full-Width Editorial Manifesto Quote */}
        <Reveal delay={60}>
          <blockquote className="border-b border-white/10 py-8 sm:py-10 lg:py-12">
            <p className="max-w-5xl font-serif text-[clamp(1.45rem,2.9vw,2.65rem)] italic leading-[1.28] tracking-[-0.01em] text-white/95">
              &ldquo;{BRAND_INFO.storyQuote}&rdquo;
            </p>
            <footer className="mt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-white/50 sm:text-[11px]">
              — Official Midhula Farm Hut Community Post
            </footer>
          </blockquote>
        </Reveal>

        {/* 3. Asymmetric Photo + Editorial Pillars Bento Grid */}
        <div className="mt-8 grid items-stretch gap-8 sm:mt-10 lg:grid-cols-12 lg:gap-10">
          {/* Left: Wide Cinematic Dual-Layer Farm Pond Visual */}
          <Reveal delay={100} className="flex flex-col lg:col-span-7">
            <div
              data-cursor="NOOLUVALLY"
              className="group relative aspect-[4/3] w-full flex-1 overflow-hidden rounded-[22px] bg-[#131614] sm:aspect-[16/10] sm:rounded-[26px] lg:aspect-auto lg:min-h-[420px]"
            >
              <Image
                src="/images/previews/farm-sanctuary.jpg"
                alt="Representative view of shade-netted freshwater breeding ponds surrounded by Kerala coconut palms"
                fill
                unoptimized
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="dual-wipe-base object-cover"
              />
              <div
                aria-hidden="true"
                className="dual-wipe-overlay absolute inset-0"
              >
                <Image
                  src="/images/generated/hero-studio-farm.jpg"
                  alt=""
                  fill
                  unoptimized
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </div>
              <div
                aria-hidden="true"
                className="dual-wipe-line pointer-events-none absolute inset-x-0 h-[3px] bg-[#d0ff71] shadow-[0_0_12px_rgba(208,255,113,0.85)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/68 via-transparent to-transparent"
              />

              <div className="pointer-events-none absolute inset-x-4 bottom-4 z-10 flex flex-wrap items-end justify-between gap-2 sm:inset-x-6 sm:bottom-6">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#d0ff71]">
                    Chembuchira · Thrissur – 680684
                  </p>
                  <p className="mt-1 text-sm font-medium text-white/95 sm:text-base">
                    Representative Kerala Breeding Ponds
                  </p>
                </div>
                <span className="hidden rounded-full bg-black/55 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-white/80 backdrop-blur-md sm:inline-block">
                  Hover for dawn view
                </span>
              </div>
            </div>
          </Reveal>

          {/* Right: Structured Story Pillars, Founder Bar & CTAs */}
          <Reveal
            delay={140}
            className="flex flex-col justify-between gap-7 lg:col-span-5"
          >
            {/* 3 Scannable Hairline Story Facts */}
            <dl className="divide-y divide-white/10 border-t border-white/10 lg:border-t-0">
              {STORY_PILLARS.map((pillar, idx) => (
                <div
                  key={pillar.label}
                  className={`${idx === 0 ? "pt-5 lg:pt-0" : "pt-5"} pb-5`}
                >
                  <dt className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#d0ff71]">
                    <span className="text-white/35">0{idx + 1}</span>
                    <span>{pillar.label}</span>
                  </dt>
                  <dd className="mt-2 text-sm leading-relaxed text-white/85 sm:text-[15px]">
                    {pillar.value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Sleek Founder Strip */}
            <div className="space-y-4">
              <a
                href={BRAND_INFO.founderInstagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-[20px] border border-white/12 bg-[#141715] p-4 transition-colors duration-300 hover:border-[#d0ff71]"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-white/15 bg-[#0b0d0c]">
                    <Image
                      src="/images/brand/logo-transparent.png"
                      alt="Midhula Farm Hut official brand mark"
                      fill
                      loading="lazy"
                      sizes="48px"
                      className="object-contain p-0.5"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#d0ff71]">
                      Founder on Instagram
                    </p>
                    <p className="truncate text-[15px] font-medium text-white">
                      {BRAND_INFO.founderHandle}
                    </p>
                  </div>
                </div>

                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/5 text-white transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#d0ff71] group-hover:text-[#0b0d0c]">
                  <InstagramIcon className="h-4 w-4 group-hover:hidden" />
                  <ArrowUpRightIcon className="hidden h-4 w-4 group-hover:block" />
                </span>
              </a>

              {/* Aligned Action Pills */}
              <div className="flex flex-col gap-2.5 sm:flex-row">
                <ShapePillLink
                  href={BRAND_INFO.googleMapsUrl}
                  label="Google Maps"
                  variant="lime"
                  external
                  cursorText="MAPS"
                  className="w-full sm:flex-1"
                  icon={<MapPinIcon className="h-4 w-4" />}
                />
                <ShapePillLink
                  href="#guides"
                  label="Farm Guides"
                  variant="light"
                  cursorText="GUIDES"
                  className="w-full sm:flex-1"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
