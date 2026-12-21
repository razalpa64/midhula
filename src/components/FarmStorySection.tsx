import Image from "next/image";
import { BRAND_INFO } from "@/data/farmData";
import { ExternalLinkIcon, InstagramIcon, MapPinIcon } from "./Icons";
import { WaterWaveDivider } from "./WaterWaveDivider";

export function FarmStorySection() {
  return (
    <section id="our-farm" className="scroll-mt-20 bg-forest text-white">
      <WaterWaveDivider fillClassName="fill-forest" className="bg-cream" />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Editorial Farm Photography & Official Brand Crest */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-teal-abyss shadow-2xl">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/previews/farm-sanctuary.jpg"
                  alt="Representative view of shade-netted freshwater breeding ponds surrounded by Kerala coconut palms"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-forest/85 via-transparent to-black/10"
                />
                <span className="absolute bottom-4 left-4 rounded-full border border-white/20 bg-forest/85 px-3 py-1 text-xs font-medium text-cream/90 backdrop-blur-sm">
                  Representative Kerala Farm Pond Visual
                </span>
              </div>
            </div>

            {/* Founder & Brand Attribution Card (strictly verified details, no fabricated bio) */}
            <div className="mt-5 flex flex-col gap-4 rounded-2xl border border-white/15 bg-forest-soft/80 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-white/20 bg-teal-abyss">
                  <Image
                    src="/images/brand/logo-transparent.png"
                    alt="Midhula Farm Hut official brand mark"
                    fill
                    loading="lazy"
                    sizes="56px"
                    className="object-contain p-0.5"
                  />
                </div>
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-[#F7B9A6]">
                    Founder Profile
                  </p>
                  <p className="mt-0.5 font-serif text-lg font-medium text-white">
                    {BRAND_INFO.founderHandle}
                  </p>
                  <p className="text-xs text-cream/75">
                    Nooluvally, Chembuchira · Thrissur, Kerala
                  </p>
                </div>
              </div>

              <a
                href={BRAND_INFO.founderInstagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/20"
              >
                <InstagramIcon className="h-4 w-4" />
                <span>Founder on Instagram</span>
              </a>
            </div>
          </div>

          {/* Real Brand Origin Story */}
          <div className="lg:col-span-6">
            <p className="text-xs font-mono font-medium uppercase tracking-widest text-[#F7B9A6]">
              Our Farm Story
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Built from Passion, Named in Honour of Midhula
            </h2>

            <blockquote className="mt-6 rounded-2xl border-l-4 border-coral bg-white/5 p-5 sm:p-6">
              <p className="font-serif text-lg italic leading-relaxed text-cream sm:text-xl">
                &ldquo;{BRAND_INFO.storyQuote}&rdquo;
              </p>
              <footer className="mt-3 flex items-center justify-between gap-4 text-xs text-cream/70">
                <span>— Official Midhula Farm Hut Community Post</span>
                <a
                  href={BRAND_INFO.storyQuoteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#F7B9A6] underline-offset-4 hover:underline"
                >
                  <span>View post</span>
                  <ExternalLinkIcon className="h-3 w-3" />
                </a>
              </footer>
            </blockquote>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-cream/85">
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
                Our approach focuses on clean water conditioning, raising
                hardy locally bred livebearers, cichlids, and freshwater
                invertebrates, and culturing natural live feeds like{" "}
                <strong className="font-semibold text-white">
                  Moina and Artemia
                </strong>{" "}
                — all shared openly in Malayalam with our 91.6K+ YouTube
                community.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 text-sm">
              <a
                href={BRAND_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-cream px-5 py-2.5 font-semibold text-forest transition-colors hover:bg-cream-alt"
              >
                <MapPinIcon className="h-4 w-4 text-coral" />
                <span>Find Farm on Google Maps</span>
              </a>
              <a
                href="#guides"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 font-semibold text-white transition-colors hover:bg-white/10"
              >
                <span>Watch Malayalam Farm Guides</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <WaterWaveDivider fillClassName="fill-cream" />
    </section>
  );
}
