"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ATLAS_CATEGORIES, type FishCategory } from "@/data/farmData";
import { ArrowUpRightIcon } from "./Icons";
import { Reveal } from "./ShapeUI";

interface SpeciesAtlasProps {
  onSelectCategory: (category: FishCategory) => void;
}

/**
 * Iconic MadeByShape interactive hover-reveal index.
 * Hovering any row glides a damped spring-tracked rounded preview card
 * and cross-wipes between habitat and studio photography.
 */
export function SpeciesAtlas({ onSelectCategory }: SpeciesAtlasProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const floatRef = useRef<HTMLDivElement>(null);
  const coords = useRef({ x: 0, y: 0, tx: 0, ty: 0 });

  useEffect(() => {
    let rafId = 0;
    const tick = () => {
      const c = coords.current;
      c.x += (c.tx - c.x) * 0.14;
      c.y += (c.ty - c.y) * 0.14;
      if (floatRef.current) {
        floatRef.current.style.transform = `translate3d(${c.x}px, ${c.y}px, 0) translate(-50%, -50%)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const handlePointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    coords.current.tx = e.clientX - rect.left;
    coords.current.ty = e.clientY - rect.top;
  };

  return (
    <section
      aria-label="Species Atlas Index"
      className="px-3 py-12 sm:px-5 sm:py-20"
    >
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                (01) — Species Index
              </p>
              <h2 className="mt-2 text-[clamp(2rem,4.2vw,3.75rem)] font-medium leading-[0.98] tracking-[-0.04em] text-[var(--text-main)]">
                What we breed at{" "}
                <span className="font-serif italic font-normal">the farm</span>
              </h2>
            </div>
            <p className="max-w-xs text-sm text-[var(--text-muted)]">
              Hover over any line to preview the species. Select a category to
              jump straight to its collection.
            </p>
          </div>
        </Reveal>

        <div
          ref={sectionRef}
          onMouseMove={handlePointerMove}
          onMouseLeave={() => setHoveredIdx(null)}
          className="relative border-y border-[var(--border-subtle)]"
        >
          {/* Floating Cursor-Tracked Dual-Image Preview Card (Desktop) */}
          <div
            ref={floatRef}
            aria-hidden="true"
            className={`pointer-events-none absolute left-0 top-0 z-20 hidden h-[230px] w-[300px] overflow-hidden rounded-[26px] border border-white/15 bg-[#0b0d0c] shadow-[0_30px_70px_-15px_rgba(0,0,0,0.48)] transition-[opacity,scale] duration-400 ease-shape lg:block ${
              hoveredIdx !== null
                ? "scale-100 opacity-100"
                : "scale-75 opacity-0"
            }`}
          >
            {ATLAS_CATEGORIES.map((row, idx) => {
              const active = hoveredIdx === idx;
              return (
                <div
                  key={row.category}
                  style={{
                    clipPath: active
                      ? "inset(0% 0% 0% 0%)"
                      : "inset(100% 0% 0% 0%)",
                    transition:
                      "clip-path 0.55s cubic-bezier(0.76, 0, 0.24, 1), opacity 0.35s ease",
                  }}
                  className={`absolute inset-0 ${
                    active ? "z-10 opacity-100" : "z-0 opacity-0"
                  }`}
                >
                  <Image
                    src={row.studioImage}
                    alt={row.headline}
                    fill
                    sizes="300px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-white">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#d0ff71]">
                      {row.index} · {row.category}
                    </span>
                    <span className="rounded-full bg-[#d0ff71] px-2 py-0.5 font-mono text-[10px] font-bold text-[#0b0d0c]">
                      {row.count}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Interactive Rows */}
          <div className="divide-y divide-[var(--border-subtle)]">
            {ATLAS_CATEGORIES.map((row, idx) => {
              const isActive = hoveredIdx === idx;
              const isDimmed = hoveredIdx !== null && !isActive;

              return (
                <button
                  key={row.category}
                  type="button"
                  data-cursor="FILTER →"
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onFocus={() => setHoveredIdx(idx)}
                  onBlur={() => setHoveredIdx(null)}
                  onClick={() => onSelectCategory(row.category)}
                  className={`group relative flex w-full items-center justify-between gap-4 py-5 text-left transition-all duration-400 ease-shape sm:py-7 ${
                    isDimmed ? "opacity-40" : "opacity-100"
                  }`}
                >
                  <div className="flex items-center gap-4 sm:gap-10">
                    <span
                      className={`font-mono text-xs transition-colors duration-300 ${
                        isActive
                          ? "text-[#0b0d0c] bg-[#d0ff71] rounded-full px-2.5 py-1 font-semibold"
                          : "text-[var(--text-muted)]"
                      }`}
                    >
                      {row.index}
                    </span>

                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-5">
                      <span className="text-[clamp(1.5rem,3.6vw,3.1rem)] font-medium leading-none tracking-[-0.035em] text-[var(--text-main)] transition-transform duration-500 ease-shape group-hover:translate-x-2">
                        {row.headline}
                      </span>
                      <span className="mt-1 text-xs text-[var(--text-muted)] sm:mt-0 sm:text-sm">
                        {row.subtitle}
                      </span>
                    </div>
                  </div>

                  {/* Mobile thumbnail + arrow */}
                  <div className="flex shrink-0 items-center gap-3">
                    <div className="relative h-12 w-16 overflow-hidden rounded-xl bg-[#0b0d0c] lg:hidden">
                      <Image
                        src={row.previewImage}
                        alt={row.headline}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </div>
                    <span className="hidden font-mono text-xs text-[var(--text-muted)] sm:inline">
                      ({String(row.count).padStart(2, "0")})
                    </span>
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] transition-all duration-400 ease-shape ${
                        isActive
                          ? "rotate-45 border-[#d0ff71] bg-[#d0ff71] text-[#0b0d0c]"
                          : "text-[var(--text-main)]"
                      }`}
                    >
                      <ArrowUpRightIcon className="h-4 w-4" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
