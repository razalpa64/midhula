"use client";

import { useState } from "react";
import Image from "next/image";

/**
 * Touch-friendly dual-layer pond photograph toggle.
 * Desktop hover smoothly previews dawn light; tap/click toggles cleanly on mobile & desktop.
 */
export function FarmPondToggle() {
  const [showDawn, setShowDawn] = useState(false);

  return (
    <div
      data-cursor={showDawn ? "DAY VIEW" : "DAWN VIEW"}
      data-active={showDawn ? "true" : "false"}
      onClick={() => setShowDawn((prev) => !prev)}
      className="group relative aspect-[4/3] w-full flex-1 cursor-pointer overflow-hidden rounded-[22px] bg-[#131614] sm:aspect-[16/10] sm:rounded-[26px] lg:aspect-auto lg:min-h-[420px]"
    >
      <Image
        src="/images/previews/farm-sanctuary.jpg"
        alt="Representative daylight view of shade-netted freshwater breeding ponds surrounded by Kerala coconut palms"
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
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/72 via-transparent to-transparent"
      />

      <div className="absolute inset-x-4 bottom-4 z-10 flex flex-wrap items-end justify-between gap-3 sm:inset-x-6 sm:bottom-6">
        <div className="pointer-events-none">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#d0ff71]">
            Chembuchira · Thrissur – 680684
          </p>
          <p className="mt-1 text-sm font-medium text-white sm:text-base">
            Representative Kerala Breeding Ponds
          </p>
        </div>

        <button
          type="button"
          aria-pressed={showDawn}
          onClick={(e) => {
            e.stopPropagation();
            setShowDawn((prev) => !prev);
          }}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/25 bg-black/70 px-4 py-2 font-mono text-xs font-medium uppercase tracking-wider text-white backdrop-blur-md transition-colors hover:border-[#d0ff71] hover:bg-[#d0ff71] hover:text-[#0b0d0c]"
        >
          <span
            aria-hidden="true"
            className={`h-2 w-2 rounded-full transition-colors ${
              showDawn ? "bg-[#d0ff71]" : "bg-white/75"
            }`}
          />
          <span>{showDawn ? "Day View" : "Dawn View"}</span>
        </button>
      </div>
    </div>
  );
}
