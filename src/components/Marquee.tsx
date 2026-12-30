"use client";

import { MARQUEE_ITEMS } from "@/data/farmData";
import { MarqueeRow } from "./ui";

export function Marquee({ inverse = false }: { inverse?: boolean }) {
  return (
    <section
      aria-hidden="true"
      className={`relative z-10 overflow-hidden border-y py-5 ${
        inverse
          ? "border-line bg-pond text-cream"
          : "border-lime bg-lime text-abyss"
      }`}
    >
      <MarqueeRow items={MARQUEE_ITEMS} className="mask-fade-x" />
    </section>
  );
}
