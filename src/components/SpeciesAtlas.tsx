"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ATLAS_CATEGORIES, type FishCategory } from "@/data/farmData";
import { ArrowUpRightIcon } from "./Icons";
import { Reveal } from "./ShapeUI";

interface SpeciesAtlasProps {
  onSelectCategory: (category: FishCategory) => void;
}

const PREVIEW_W = 288;
const PREVIEW_H = 216;
const CURSOR_GAP = 26;

/**
 * MadeByShape interactive Species Atlas with true smooth cursor-following preview.
 * - Follows both X & Y cursor coordinates with damped spring inertia + subtle velocity tilt.
 * - Snaps cleanly on initial hover/focus (never flies in from (0,0)).
 * - Automatically flips left/right near edges so it never clips off-screen.
 * - Syncs accurately on scroll while pointer stays still.
 * - Compact, crisp thumbnail layout on mobile (touch-safe, zero stuck overlays).
 */
export function SpeciesAtlas({ onSelectCategory }: SpeciesAtlasProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const floatRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef({
    x: 0,
    y: 0,
    tx: 0,
    ty: 0,
    rot: 0,
    clientX: -1,
    clientY: -1,
    isPointerActive: false,
    initialized: false,
    rafId: 0,
    finePointer: false,
  });

  const updateTargetRef = useRef<
    ((clientX: number, clientY: number, snap: boolean) => void) | null
  >(null);

  useEffect(() => {
    const s = stateRef.current;
    s.finePointer =
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: fine)").matches;

    const applyTransform = () => {
      if (floatRef.current) {
        floatRef.current.style.transform = `translate3d(${s.x}px, ${s.y}px, 0) translate(-50%, -50%) rotate(${s.rot.toFixed(2)}deg)`;
      }
    };

    const tick = () => {
      const dx = s.tx - s.x;
      const dy = s.ty - s.y;
      const targetRot = Math.max(-5.5, Math.min(5.5, dx * 0.045));
      const dRot = targetRot - s.rot;

      if (
        Math.abs(dx) < 0.15 &&
        Math.abs(dy) < 0.15 &&
        Math.abs(dRot) < 0.08
      ) {
        s.x = s.tx;
        s.y = s.ty;
        s.rot = 0;
        applyTransform();
        s.rafId = 0;
        return;
      }

      s.x += dx * 0.16;
      s.y += dy * 0.16;
      s.rot += dRot * 0.18;
      applyTransform();
      s.rafId = window.requestAnimationFrame(tick);
    };

    const scheduleTick = () => {
      if (!s.rafId) {
        s.rafId = window.requestAnimationFrame(tick);
      }
    };

    const updateFromClient = (clientX: number, clientY: number, snap = false) => {
      const container = sectionRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();

      const relX = clientX - rect.left;
      const relY = clientY - rect.top;

      // Smart side flip: sit right of cursor unless near right edge, then flip left
      const fitsRight = relX + CURSOR_GAP + PREVIEW_W < rect.width;
      const desiredX = fitsRight
        ? relX + CURSOR_GAP + PREVIEW_W / 2
        : relX - CURSOR_GAP - PREVIEW_W / 2;

      const minX = PREVIEW_W / 2 + 8;
      const maxX = Math.max(minX, rect.width - PREVIEW_W / 2 - 8);
      const targetX = Math.min(Math.max(minX, desiredX), maxX);

      const minY = PREVIEW_H / 2 - 12;
      const maxY = Math.max(minY, rect.height - PREVIEW_H / 2 + 12);
      const targetY = Math.min(Math.max(minY, relY), maxY);

      s.tx = targetX;
      s.ty = targetY;

      if (snap || !s.initialized) {
        s.initialized = true;
        s.x = targetX;
        s.y = targetY;
        s.rot = 0;
        applyTransform();
      } else {
        scheduleTick();
      }
    };

    updateTargetRef.current = updateFromClient;

    const onScroll = () => {
      if (!s.isPointerActive || !s.finePointer || s.clientX < 0) return;
      updateFromClient(s.clientX, s.clientY, false);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (s.rafId) window.cancelAnimationFrame(s.rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
    const s = stateRef.current;
    if (!s.finePointer) return;
    s.clientX = e.clientX;
    s.clientY = e.clientY;
    s.isPointerActive = true;
    updateTargetRef.current?.(e.clientX, e.clientY, !s.initialized);
  };

  const handleRowEnter = (
    idx: number,
    e: React.PointerEvent<HTMLButtonElement>
  ) => {
    if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
    const s = stateRef.current;
    if (!s.finePointer) return;
    const wasHidden = hoveredIdx === null;
    s.clientX = e.clientX;
    s.clientY = e.clientY;
    s.isPointerActive = true;
    setHoveredIdx(idx);
    updateTargetRef.current?.(e.clientX, e.clientY, wasHidden || !s.initialized);
  };

  const handleRowFocus = (
    idx: number,
    e: React.FocusEvent<HTMLButtonElement>
  ) => {
    const s = stateRef.current;
    if (!s.finePointer) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const targetClientX = rect.left + rect.width * 0.62;
    const targetClientY = rect.top + rect.height / 2;
    const wasHidden = hoveredIdx === null;
    s.clientX = targetClientX;
    s.clientY = targetClientY;
    s.isPointerActive = false;
    setHoveredIdx(idx);
    updateTargetRef.current?.(
      targetClientX,
      targetClientY,
      wasHidden || !s.initialized
    );
  };

  const handleLeaveContainer = () => {
    stateRef.current.isPointerActive = false;
    setHoveredIdx(null);
  };

  return (
    <section
      aria-label="Species Atlas Index"
      className="px-4 py-10 sm:px-6 sm:py-14 lg:px-8"
    >
      <div className="mx-auto max-w-[1380px]">
        <Reveal>
          <div className="mb-6 flex flex-col justify-between gap-3 sm:mb-8 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)] sm:text-[11px]">
                Species Index
              </p>
              <h2 className="mt-2 text-[clamp(1.9rem,4vw,3.3rem)] font-medium leading-[1.02] tracking-[-0.04em] text-[var(--text-main)]">
                What we breed at{" "}
                <span className="font-serif italic font-normal">the farm</span>
              </h2>
            </div>
            <p className="hidden max-w-xs text-sm text-[var(--text-muted)] sm:block">
              Move over any row to preview each species. Tap to filter below.
            </p>
          </div>
        </Reveal>

        {/* Mobile Native Horizontal Story-Card Carousel */}
        <div className="scrollbar-none -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 lg:hidden">
          {ATLAS_CATEGORIES.map((row) => (
            <button
              key={`mob-${row.category}`}
              type="button"
              onClick={() => onSelectCategory(row.category)}
              className="group relative aspect-[4/3] w-[68vw] max-w-[250px] shrink-0 snap-start overflow-hidden rounded-[22px] bg-[#0b0d0c] text-left"
            >
              <Image
                src={row.studioImage}
                alt={row.headline}
                fill
                quality={75}
                sizes="250px"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/20 to-transparent"
              />
              <span className="absolute left-3 top-3 rounded-full bg-black/55 px-2.5 py-1 font-mono text-xs font-semibold text-[#d0ff71] backdrop-blur-sm">
                {row.index}
              </span>
              <span className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#d0ff71] text-[#0b0d0c]">
                <ArrowUpRightIcon className="h-4 w-4" />
              </span>
              <div className="absolute inset-x-3.5 bottom-3.5 text-white">
                <p className="text-base font-semibold leading-tight tracking-[-0.02em]">
                  {row.headline}
                </p>
                <p className="mt-0.5 line-clamp-1 text-xs text-white/80">
                  {row.subtitle}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Desktop Interactive Cursor-Following Index */}
        <div
          ref={sectionRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handleLeaveContainer}
          className="relative hidden border-y border-[var(--border-subtle)] lg:block"
        >
          {/* Floating Cursor-Following Preview Card (Desktop fine pointer) */}
          <div
            ref={floatRef}
            aria-hidden="true"
            style={{ width: PREVIEW_W, height: PREVIEW_H }}
            className={`pointer-events-none absolute left-0 top-0 z-20 hidden overflow-hidden rounded-[22px] border border-white/20 bg-[#0b0d0c] shadow-[0_28px_60px_-14px_rgba(0,0,0,0.48)] transition-opacity duration-250 ease-shape lg:block ${
              hoveredIdx !== null ? "opacity-100" : "opacity-0"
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
                      "clip-path 0.45s cubic-bezier(0.76, 0, 0.24, 1), opacity 0.28s ease",
                  }}
                  className={`absolute inset-0 ${
                    active ? "z-10 opacity-100" : "z-0 opacity-0"
                  }`}
                >
                  <Image
                    src={row.studioImage}
                    alt={row.headline}
                    fill
                    quality={75}
                    sizes="288px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3.5 font-mono text-xs uppercase tracking-wider text-[#d0ff71]">
                    {row.index} · {row.category}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Balanced Responsive Rows */}
          <div className="divide-y divide-[var(--border-subtle)]">
            {ATLAS_CATEGORIES.map((row, idx) => {
              const isActive = hoveredIdx === idx;
              const isDimmed = hoveredIdx !== null && !isActive;

              return (
                <button
                  key={row.category}
                  type="button"
                  onPointerEnter={(e) => handleRowEnter(idx, e)}
                  onFocus={(e) => handleRowFocus(idx, e)}
                  onBlur={handleLeaveContainer}
                  onClick={() => onSelectCategory(row.category)}
                  className={`group flex w-full items-center justify-between gap-3 py-4 text-left transition-opacity duration-300 ease-shape sm:gap-6 sm:py-6 ${
                    isDimmed ? "lg:opacity-40" : "opacity-100"
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3.5 sm:items-baseline sm:gap-8">
                    <span className="hidden w-6 shrink-0 font-mono text-xs text-[var(--text-muted)] transition-colors duration-300 group-hover:text-[var(--text-main)] sm:inline">
                      {row.index}
                    </span>

                    <div className="relative h-12 w-14 shrink-0 overflow-hidden rounded-xl bg-[#0b0d0c] lg:hidden">
                      <Image
                        src={row.previewImage}
                        alt={row.headline}
                        fill
                        quality={75}
                        sizes="56px"
                        className="object-cover"
                      />
                    </div>

                    <div className="min-w-0">
                      <span className="block truncate text-[1.15rem] font-medium leading-tight tracking-[-0.025em] text-[var(--text-main)] transition-transform duration-400 ease-shape sm:text-[clamp(1.65rem,3vw,2.6rem)] sm:leading-[1.06] sm:tracking-[-0.035em] lg:group-hover:translate-x-2">
                        {row.headline}
                      </span>
                      <span className="mt-0.5 block truncate text-xs text-[var(--text-muted)] sm:mt-1 sm:text-sm">
                        {row.subtitle}
                      </span>
                    </div>
                  </div>

                  <span
                    className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] transition-all duration-350 ease-shape sm:h-11 sm:w-11 ${
                      isActive
                        ? "rotate-45 border-[#d0ff71] bg-[#d0ff71] text-[#0b0d0c]"
                        : "text-[var(--text-main)]"
                    }`}
                  >
                    <ArrowUpRightIcon className="h-4 w-4" />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
