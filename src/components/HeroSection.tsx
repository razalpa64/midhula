import Image from "next/image";
import { BRAND_INFO } from "@/data/farmData";
import { ArrowRightIcon, MapPinIcon, WhatsAppIcon } from "./Icons";
import { WaterWaveDivider } from "./WaterWaveDivider";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-teal-abyss text-white"
    >
      {/* Background aquatic visual with crisp fish visibility on the right */}
      <div className="absolute inset-0">
        <Image
          src="/images/previews/hero-aquatic.jpg"
          alt="Vibrant ornamental fancy guppies swimming among lush aquatic Vallisneria plants in clear deep-teal water"
          fill
          preload
          sizes="100vw"
          className="object-cover object-[72%_center] sm:object-center"
        />

        {/* Directional readability scrim: protects headline on left, keeps fish clear on right */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-teal-abyss/95 via-teal-abyss/75 to-teal-abyss/20 md:via-teal-abyss/65 md:to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-teal-abyss via-transparent to-teal-abyss/40"
        />

        {/* Subtle water-caustic surface shimmer */}
        <div
          aria-hidden="true"
          className="animate-caustic pointer-events-none absolute -top-24 left-0 h-[360px] w-full max-w-[560px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(148,226,213,0.22),transparent_70%)] blur-2xl sm:left-1/4"
        />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-24 pt-14 sm:px-6 sm:pb-28 sm:pt-20 lg:px-8 lg:pb-32 lg:pt-24">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="max-w-2xl lg:col-span-7">
            {/* Location Eyebrow */}
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-teal-abyss/75 px-3.5 py-1.5 text-xs font-medium tracking-wide text-cream/95 backdrop-blur-sm">
              <MapPinIcon className="h-3.5 w-3.5 text-coral" />
              <span>{BRAND_INFO.shortLocation}</span>
            </div>

            <h1 className="mt-6 font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              The Colourful World of{" "}
              <span className="italic font-normal text-[#F7B9A6]">
                Midhula Farm Hut
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-cream/90 sm:text-lg">
              Discover vibrant ornamental fish from our farm in Thrissur,
              Kerala. Explore our varieties and enquire about current
              availability.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#collection"
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-coral px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-black/25 transition-colors hover:bg-coral-hover sm:text-base"
              >
                <span>Explore Fish</span>
                <ArrowRightIcon className="h-4 w-4" />
              </a>

              <a
                href={BRAND_INFO.defaultWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full border border-white/30 bg-teal-abyss/80 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-white/60 hover:bg-teal-deep sm:text-base"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#6ee7b7]" />
                <span>Order on WhatsApp</span>
              </a>
            </div>

            {/* Quiet farm metadata row */}
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-cream/75 sm:text-sm">
              <span className="font-mono uppercase tracking-wider text-cream/85">
                {BRAND_INFO.primaryPhoneDisplay}
              </span>
              <span aria-hidden="true" className="text-white/30">
                •
              </span>
              <span>Kerala &amp; All-India Live Fish Courier</span>
              <span aria-hidden="true" className="text-white/30">
                •
              </span>
              <span className="text-cream/65">
                Representative Aquatic Showcase
              </span>
            </div>
          </div>

          {/* Right subtle authentic brand crest pill (keeps fish photography unobstructed) */}
          <div className="hidden justify-end lg:col-span-5 lg:flex">
            <div className="animate-float-slow flex items-center gap-4 rounded-2xl border border-white/15 bg-teal-abyss/80 p-4 backdrop-blur-md shadow-2xl">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-white/20 bg-teal-abyss">
                <Image
                  src="/images/brand/logo-transparent.png"
                  alt="Midhula Farm Hut Crest"
                  fill
                  sizes="56px"
                  className="object-contain p-0.5"
                />
              </div>
              <div className="pr-2">
                <p className="text-xs font-mono uppercase tracking-widest text-[#F7B9A6]">
                  Official Brand Mark
                </p>
                <p className="mt-0.5 font-serif text-base font-medium text-white">
                  91.6K YouTube · 28.7K+ IG
                </p>
                <p className="text-xs text-cream/75">
                  729 fish care &amp; breeding videos
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Organic curved wave transition into Trust Strip */}
      <WaterWaveDivider
        fillClassName="fill-cream"
        className="relative z-10 -mt-1"
      />
    </section>
  );
}
