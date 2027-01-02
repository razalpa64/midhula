"use client";

import type { ReactNode } from "react";

const TICKER = [
  "Farm-bred in Thrissur",
  "Live price on WhatsApp",
  "Oxygen-packed all India",
  "Honest batches, no mystery origins",
  "729 Malayalam guides",
  "Good colour, grown at home",
];

const PHOTOS = [
  { src: "/images/generated/hero-v2-cichlids.jpg", alt: "Blue cichlids" },
  { src: "/images/generated/hero-v2-shrimp.jpg", alt: "Red shrimp" },
  { src: "/images/generated/hero-v2-farm.jpg", alt: "Nooluvally farm" },
  { src: "/images/generated/hero-wander.jpg", alt: "Kerala ponds" },
  { src: "/images/generated/hero-v2-guppies.jpg", alt: "Fancy guppies" },
  { src: "/images/generated/hero-v2-betta.jpg", alt: "Halfmoon betta" },
  { src: "/images/generated/hero-v2-zebra.jpg", alt: "Green zebra danios" },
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
      className={`overflow-hidden py-2 md:py-3 ${
        inverse ? "bg-abyss text-white" : "bg-soft text-navy"
      }`}
    >
      <Loop>
        <div className="flex items-center gap-8 pr-8">
          {TICKER.map((item) => (
            <span key={item} className="flex items-center gap-8">
              <span className="whitespace-nowrap font-display text-xs font-extrabold uppercase tracking-[0.12em] md:text-base">
                {item}
              </span>
              <span className="text-lagoon">●</span>
            </span>
          ))}
        </div>
      </Loop>
    </section>
  );
}

export function PhotoStrip() {
  return (
    <section aria-hidden="true" className="overflow-hidden bg-page py-3 md:py-8">
      <Loop fast>
        <div className="flex gap-3 pr-3 md:gap-4 md:pr-4">
          {PHOTOS.map((photo) => (
            <img
              key={photo.src}
              src={photo.src}
              alt=""
              className="h-[8.5rem] w-[11.5rem] rounded-[1.15rem] object-cover shadow-sm md:h-44 md:w-72 md:rounded-[1.4rem]"
            />
          ))}
        </div>
      </Loop>
    </section>
  );
}
