import Image from "next/image";
import { BRAND_INFO } from "@/data/farmData";
import { ExternalLinkIcon, InstagramIcon, MapPinIcon } from "./Icons";
import { Reveal, ShapePillLink } from "./ShapeUI";

export function FarmStorySection() {
  return (
    <section
      id="our-farm"
      className="scroll-mt-20 px-3 py-6 sm:px-6 sm:py-10 lg:px-8"
    >
      <div className="mx-auto max-w-[1380px] overflow-hidden rounded-[26px] bg-[#0b0d0c] px-5 py-10 text-[#f4f5f2] sm:rounded-[36px] sm:px-10 sm:py-14 lg:px-16 lg:py-16">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
          {/* Left: Clean Dawn Farm Photography & Compact Founder Row */}
          <Reveal className="lg:col-span-6">
            <div
              data-cursor="NOOLUVALLY"
              className="group relative overflow-hidden rounded-[24px] bg-[#131614]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src="/images/previews/farm-sanctuary.jpg"
                  alt="Representative view of shade-netted freshwater breeding ponds surrounded by Kerala coconut palms"
                  fill
                  quality={90}
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 50vw"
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
                    quality={90}
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="dual-wipe-line pointer-events-none absolute inset-x-0 h-[3px] bg-[#d0ff71] shadow-[0_0_12px_rgba(208,255,113,0.85)]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"
                />

                <span className="absolute bottom-3.5 left-3.5 z-10 inline-flex items-center gap-2 rounded-full bg-black/60 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-white/95 backdrop-blur-md">
                  <MapPinIcon className="h-3.5 w-3.5 text-[#d0ff71]" />
                  <span>Representative Farm Pond Visual</span>
                </span>
              </div>
            </div>

            {/* Clean Founder Strip */}
            <div className="mt-4 flex flex-col gap-3 rounded-[20px] border border-white/10 bg-[#141715] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
              <div className="flex items-center gap-3.5">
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
                    Founder Profile
                  </p>
                  <p className="truncate text-base font-medium tracking-tight text-white">
                    {BRAND_INFO.founderHandle}
                  </p>
                  <p className="text-xs text-white/55">
                    Nooluvally, Chembuchira · Thrissur
                  </p>
                </div>
              </div>

              <a
                href={BRAND_INFO.founderInstagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#d0ff71] hover:bg-[#d0ff71] hover:text-[#0b0d0c]"
              >
                <InstagramIcon className="h-4 w-4" />
                <span>Instagram</span>
              </a>
            </div>
          </Reveal>

          {/* Right: Editorial Origin Story */}
          <Reveal delay={80} className="lg:col-span-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#d0ff71] sm:text-[11px]">
              Our Farm Story
            </p>
            <h2 className="mt-2.5 text-[clamp(2rem,4vw,3.5rem)] font-medium leading-[1.0] tracking-[-0.04em] text-white">
              Built from passion, named in honour of{" "}
              <span className="font-serif italic font-normal text-[#d0ff71]">
                Midhula
              </span>
            </h2>

            <blockquote className="mt-6 border-l-2 border-[#d0ff71] pl-5 sm:mt-7">
              <p className="font-serif text-xl italic leading-[1.38] text-white/95 sm:text-2xl">
                &ldquo;{BRAND_INFO.storyQuote}&rdquo;
              </p>
              <footer className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-white/55">
                <span className="font-mono text-[10px] uppercase tracking-wider">
                  Official Community Post
                </span>
                <a
                  href={BRAND_INFO.storyQuoteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#d0ff71] underline-offset-4 hover:underline"
                >
                  <span>View post</span>
                  <ExternalLinkIcon className="h-3 w-3" />
                </a>
              </footer>
            </blockquote>

            <div className="mt-6 space-y-3.5 text-sm leading-relaxed text-white/75 sm:text-[15px]">
              <p>
                Located along the{" "}
                <strong className="font-semibold text-white">
                  Mupliyam–Chembuchira Road in Nooluvally, Thrissur
                </strong>
                , Midhula Farm Hut grew from personal hobby tanks into an
                ornamental and edible fish breeding unit alongside practical
                fisheries and aquaculture guidance.
              </p>
              <p>
                Our approach focuses on clean water conditioning, raising hardy
                locally bred livebearers, cichlids, and freshwater
                invertebrates, and culturing natural live feeds like{" "}
                <strong className="font-semibold text-white">
                  Moina and Artemia
                </strong>{" "}
                — all shared openly in Malayalam with our 91.6K+ YouTube
                community.
              </p>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <ShapePillLink
                href={BRAND_INFO.googleMapsUrl}
                label="Find Farm on Google Maps"
                variant="lime"
                external
                cursorText="MAPS"
                className="w-full sm:w-auto"
                icon={<MapPinIcon className="h-4 w-4" />}
              />
              <ShapePillLink
                href="#guides"
                label="Watch Malayalam Guides"
                variant="light"
                cursorText="GUIDES"
                className="w-full sm:w-auto"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
