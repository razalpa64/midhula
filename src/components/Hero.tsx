"use client";

import { motion } from "motion/react";
import { BRAND_INFO } from "@/data/farmData";
import { EASE, Magnetic } from "./ui";

export function Hero({
  onShop,
}: {
  onShop: () => void;
}) {
  return (
    <section
      id="top"
      className="flex min-h-[min(88svh,820px)] flex-col justify-center px-5 pb-10 pt-8 md:px-12 md:pb-16 md:pt-12"
    >
      <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-muted md:text-xs">
        Ornamental fish farm · Thrissur
      </p>
      <motion.h1
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: EASE }}
        className="mt-4 font-serif text-[clamp(3.4rem,16vw,9rem)] leading-[0.82] tracking-tight text-ink"
      >
        MIDHULA
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.12, ease: EASE }}
        className="mt-6 max-w-xl font-serif text-[clamp(1.45rem,4.2vw,2.75rem)] leading-[1.15] text-ink"
      >
        Farm-bred fish.
        <br />
        Honest batches.
        <br />
        <em className="italic">No mystery origins.</em>
      </motion.p>
      <motion.p
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.22, ease: EASE }}
        className="mt-5 max-w-md text-[15px] leading-relaxed text-muted"
      >
        Add to your bag, confirm live price on WhatsApp, oxygen-packed from
        Nooluvally to your tank.
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.32, ease: EASE }}
        className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
      >
        <Magnetic>
          <button
            type="button"
            onClick={() => onShop()}
            className="min-h-12 w-full rounded-full bg-navy px-7 py-3.5 text-sm font-semibold text-page sm:w-auto"
          >
            Shop the collection
          </button>
        </Magnetic>
        <Magnetic>
          <a
            href="#why"
            className="flex min-h-12 w-full items-center justify-center rounded-full border border-ink/20 px-7 py-3.5 text-sm font-semibold text-ink sm:w-auto"
          >
            A bit about us
          </a>
        </Magnetic>
      </motion.div>
      <p className="sr-only">
        {BRAND_INFO.name}. {BRAND_INFO.tagline}
      </p>
    </section>
  );
}
