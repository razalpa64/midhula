import Image from "next/image";
import { BRAND_INFO } from "@/data/farmData";
import {
  ArrowUpRightIcon,
  ExternalLinkIcon,
  InstagramIcon,
  MapPinIcon,
} from "./Icons";
import { FarmPondToggle } from "./FarmPondToggle";
import { Reveal, ShapePillLink } from "./ShapeUI";

const STORY_PILLARS = [
  {
    label: "Location",
    value: "Mupliyam–Chembuchira Road, Nooluvally, Thrissur – 680684",
  },
  {
    label: "Focus",
    value:
      "Ornamental fish breeding paired with practical fisheries and aquaculture guidance",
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
      <div className="mx-auto max-w-[1380px] overflow-hidden rounded-[26px] bg-[#0b0d0c] px-5 py-10 text-[#f4f5f2] sm:rounded-[36px] sm:px-10 sm:py-14 lg:px-16 lg:py-16">
        {/* 1. Monumental Opening Chapter Header */}
        <Reveal>
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-8 lg:flex-row lg:items-end lg:pb-10">
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#d0ff71]">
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
              className="group inline-flex min-h-[44px] w-fit shrink-0 items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-white/80 transition-colors hover:text-[#d0ff71]"
            >
              <span>Official Origin Post</span>
              <ExternalLinkIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </Reveal>

        {/* 2. Full-Width Editorial Manifesto Quote */}
        <Reveal delay={40}>
          <blockquote className="border-b border-white/10 py-8 sm:py-10 lg:py-12">
            <p className="max-w-5xl font-serif text-[clamp(1.45rem,2.9vw,2.65rem)] italic leading-[1.28] tracking-[-0.01em] text-white/95">
              &ldquo;{BRAND_INFO.storyQuote}&rdquo;
            </p>
            <footer className="mt-4 font-mono text-xs uppercase tracking-[0.12em] text-white/75">
              — Official Midhula Farm Hut Community Post
            </footer>
          </blockquote>
        </Reveal>

        {/* 3. Asymmetric Photo + Editorial Pillars Bento Grid */}
        <div className="mt-8 grid items-stretch gap-8 sm:mt-10 lg:grid-cols-12 lg:gap-10">
          {/* Left: Touch-friendly Dawn / Day Pond View Toggle */}
          <Reveal delay={60} className="flex flex-col lg:col-span-7">
            <FarmPondToggle />
          </Reveal>

          {/* Right: Structured Story Pillars, Founder Bar & CTAs */}
          <Reveal
            delay={90}
            className="flex flex-col justify-between gap-7 lg:col-span-5"
          >
            <dl className="divide-y divide-white/10 border-t border-white/10 lg:border-t-0">
              {STORY_PILLARS.map((pillar, idx) => (
                <div
                  key={pillar.label}
                  className={`${idx === 0 ? "pt-5 lg:pt-0" : "pt-5"} pb-5`}
                >
                  <dt className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.12em] text-[#d0ff71]">
                    <span className="text-white/60">0{idx + 1}</span>
                    <span>{pillar.label}</span>
                  </dt>
                  <dd className="mt-2 text-sm leading-relaxed text-white/85 sm:text-[15px]">
                    {pillar.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="space-y-4">
              <a
                href={BRAND_INFO.founderInstagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[44px] items-center justify-between gap-3 rounded-[20px] border border-white/15 bg-[#141715] p-4 transition-colors duration-300 hover:border-[#d0ff71]"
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
                    <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#d0ff71]">
                      Founder on Instagram
                    </p>
                    <p className="truncate text-[15px] font-medium text-white">
                      {BRAND_INFO.founderHandle}
                    </p>
                  </div>
                </div>

                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#d0ff71] group-hover:text-[#0b0d0c]">
                  <InstagramIcon className="h-4 w-4 group-hover:hidden" />
                  <ArrowUpRightIcon className="hidden h-4 w-4 group-hover:block" />
                </span>
              </a>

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
