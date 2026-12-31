"use client";

import type { ReactNode } from "react";

const TICKER = [
  "Farm-bred in Thrissur",
  "Live price on WhatsApp",
  "Oxygen-packed all India",
  "Honest batches",
  "729 Malayalam guides",
  "Good colour, grown at home",
];

const PHOTOS = [
  { src: "/images/generated/hero-v2-guppies.jpg", alt: "Fancy guppies" },
  { src: "/images/generated/hero-v2-betta.jpg", alt: "Halfmoon betta" },
  { src: "/images/generated/hero-v2-zebra.jpg", alt: "Green zebra danios" },
  { src: "/images/generated/hero-v2-cichlids.jpg", alt: "Blue cichlids" },
  { src: "/images/generated/hero-v2-shrimp.jpg", alt: "Red shrimp" },
  { src: "/images/generated/hero-v2-farm.jpg", alt: "Nooluvally farm" },
  { src: "/images/generated/hero-wander.jpg", alt: "Kerala ponds" },
  { src: "/images/previews/guppies.jpg", alt: "Guppy tank" },
];

function Loop({
  children,
  fast = false,
}: {
  children: ReactNode;
  fast?: boolean;
}) {
  return (
    <div className="marquee-hover overflow-hidden">
      <div className={`flex w-max ${fast ? "animate-marquee-fast" : "animate-marquee"}`}>
        {children}
        <div aria-hidden="true" className="flex">
          {children}
        </div>
      </div>
    </div>
  );
}

export function Marquee({ inverse = false }: { inverse?: boolean }) {
  return (
    <section
      aria-hidden="true"
      className={`overflow-hidden border-y border-line py-3 md:py-4 ${
        inverse ? "bg-navy text-page" : "bg-transparent text-ink"
      }`}
    >
      <Loop>
        <div className="flex items-center gap-6 pr-6 md:gap-10 md:pr-10">
          {TICKER.map((item) => (
            <span key={item} className="flex items-center gap-6 md:gap-10">
              <span className="whitespace-nowrap font-display text-sm font-bold uppercase tracking-[0.14em] md:text-xl">
                {item}
              </span>
              <span className="text-lagoon">•</span>
            </span>
          ))}
        </div>
      </Loop>
    </section>
  );
}

export function PhotoStrip() {
  return (
    <section aria-hidden="true" className="overflow-hidden py-6 md:py-10">
      <Loop fast>
        <div className="flex gap-3 pr-3 md:gap-4 md:pr-4">
          {PHOTOS.map((photo) => (
            <img
              key={photo.src}
              src={photo.src}
              alt=""
              className="h-36 w-52 rounded-2xl object-cover md:h-56 md:w-80 md:rounded-3xl"
            />
          ))}
        </div>
      </Loop>
    </section>
  );
}
