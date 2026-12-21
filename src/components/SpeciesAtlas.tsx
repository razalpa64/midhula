"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ATLAS_CATEGORIES, type FishCategory } from "@/data/farmData";
import { ArrowUpRightIcon } from "./Icons";
import { Reveal } from "./ShapeUI";

interface SpeciesAtlasProps {
  onSelectCategory: (category: FishCategory) => void;
}

const PREVIEW_W = 280;
const PREVIEW_H = 210;

/**
 * Iconic MadeByShape interactive hover-reveal index.
 * Fixes:
 * - Zero swoop from (0,0) on first hover/focus (snaps directly into position).
 * - Right-lane alignment & safe bounds clamping so text is never blocked or clipped.
 * - Live scroll recalculation so preview tracks accurately while scrolling.
 * - Full keyboard focus support positioning preview cleanly beside the focused row.
 * - Touch device guard so taps never leave a stuck floating preview card.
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
    clientY: 0,
    isPointerActive: false,
    initialized: false,
    rafId: 0,
    finePointer: false,
  });

  useEffect(() => {
    const s = stateRef.current;
    s.finePointer =
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: fine)").matches;

    const applyTransform = () => {
      if (floatRef.current) {
        floatRef.current.style.transform = `translate3d(${s.x}px, ${s.y}px, 0) translate(-50%, -50%)`;
      }
    };

    const tick = () => {
      const dx = s.tx - s.x;
      const dy = s.ty - s.y;
      if (Math.abs(dx) < 0.2 && Math.abs(dy) < 0.2) {
        s.x = s.tx;
        s.y = s.ty;
        applyTransform();
        s.rafId = 0;
        return;
      }
      s.x += dx * 0.16;
      s.y += dy * 0.16;
      applyTransform();
      s.rafId = window.requestAnimationFrame(tick);
    };

    const scheduleTick = () => {
      if (!s.rafId) {
        s.rafId = window.requestAnimationFrame(tick);
      }
    };

    const updateVerticalFromClientY = (clientY: number, snap = false) => {
      const container = sectionRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      // Place preview cleanly in a dedicated right-hand lane so row titles stay readable
      const targetX = Math.max(
        PREVIEW_W / 2 + 16,
        rect.width - PREVIEW_W / 2 - 110
      );
      const rawY = clientY - rect.top;
      const targetY = Math.min(
        Math.max(PREVIEW_H / 2 + 8, rawY),
        Math.max(PREVIEW_H / 2 + 8, rect.height - PREVIEW_H / 2 - 8)
      );

      s.tx = targetX;
      s.ty = targetY;

      if (snap || !s.initialized) {
        s.initialized = true;
        s.x = targetX;
        s.y = targetY;
        applyTransform();
      } else {
        scheduleTick();
      }
    };

    const onScroll = () => {
      if (!s.isPointerActive || !s.finePointer) return;
      updateVerticalFromClientY(s.clientY, false);
    };

    // Store helper on container dataset via closure
    (
      containerRefCallback as {
        current: ((clientY: number, snap: boolean) => void) | null;
      }
    ).current = updateVerticalFromClientY;

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (s.rafId) window.cancelAnimationFrame(s.rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const containerRefCallback = useRef<
    ((clientY: number, snap: boolean) => void) | null
  >(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
    const s = stateRef.current;
    if (!s.finePointer) return;
    s.clientY = e.clientY;
    s.isPointerActive = true;
    containerRefCallback.current?.(e.clientY, !s.initialized);
  };

  const handleRowEnter = (
    idx: number,
    e: React.PointerEvent<HTMLButtonElement>
  ) => {
    if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
    const s = stateRef.current;
    if (!s.finePointer) return;
    const wasHidden = hoveredIdx === null;
    s.clientY = e.clientY;
    s.isPointerActive = true;
    setHoveredIdx(idx);
    containerRefCallback.current?.(e.clientY, wasHidden || !s.initialized);
  };

  const handleRowFocus = (
    idx: number,
    e: React.FocusEvent<HTMLButtonElement>
  ) => {
    const s = stateRef.current;
    if (!s.finePointer) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const centerY = rect.top + rect.height / 2;
    const wasHidden = hoveredIdx === null;
    s.clientY = centerY;
    s.isPointerActive = false;
    setHoveredIdx(idx);
    containerRefCallback.current?.(centerY, wasHidden || !s.initialized);
  };

  const handleLeaveContainer = () => {
    stateRef.current.isPointerActive = false;
    setHoveredIdx(null);
  };

  return (
    <section
      aria-label="Species Atlas Index"
      className="px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-[1380px]">
        <Reveal>
          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                Species Index
              </p>
              <h2 className="mt-3 text-[clamp(2.1rem,4.2vw,3.6rem)] font-medium leading-[1.02] tracking-[-0.04em] text-[var(--text-main)]">
                What we breed at{" "}
                <span className="font-serif italic font-normal">the farm</span>
              </h2>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-[var(--text-muted)]">
              Hover a line to preview each species. Click to filter the full
              collection below.
            </p>
          </div>
        </Reveal>

        <div
          ref={sectionRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handleLeaveContainer}
          className="relative border-y border-[var(--border-subtle)]"
        >
          {/* Dedicated Right-Lane Cursor-Tracked Preview Card (Desktop) */}
          <div
            ref={floatRef}
            aria-hidden="true"
            style={{ width: PREVIEW_W, height: PREVIEW_H }}
            className={`pointer-events-none absolute left-0 top-0 z-20 hidden overflow-hidden rounded-[24px] border border-white/15 bg-[#0b0d0c] shadow-[0_28px_60px_-16px_rgba(0,0,0,0.45)] transition-opacity duration-300 ease-shape lg:block ${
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
                      "clip-path 0.5s cubic-bezier(0.76, 0, 0.24, 1), opacity 0.3s ease",
                  }}
                  className={`absolute inset-0 ${
                    active ? "z-10 opacity-100" : "z-0 opacity-0"
                  }`}
                >
                  <Image
                    src={row.studioImage}
                    alt={row.headline}
                    fill
                    quality={90}
                    sizes="280px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3.5 font-mono text-[10px] uppercase tracking-widest text-[#d0ff71]">
                    {row.category}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Spacious Editorial Rows */}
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
                  className={`group flex w-full items-center justify-between gap-6 py-7 text-left transition-opacity duration-300 ease-shape sm:py-9 ${
                    isDimmed ? "opacity-40" : "opacity-100"
                  }`}
                >
                  <div className="flex items-baseline gap-5 sm:gap-10">
                    <span className="w-7 font-mono text-xs text-[var(--text-muted)] transition-colors duration-300 group-hover:text-[var(--text-main)]">
                      {row.index}
                    </span>

                    <div>
                      <span className="block text-[clamp(1.6rem,3.4vw,2.85rem)] font-medium leading-[1.06] tracking-[-0.035em] text-[var(--text-main)] transition-transform duration-400 ease-shape group-hover:translate-x-2">
                        {row.headline}
                      </span>
                      <span className="mt-1.5 block text-sm text-[var(--text-muted)]">
                        {row.subtitle}
                      </span>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-4">
                    <div className="relative h-12 w-16 overflow-hidden rounded-xl bg-[#0b0d0c] lg:hidden">
                      <Image
                        src={row.previewImage}
                        alt={row.headline}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </div>
                    <span
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-subtle)] transition-all duration-400 ease-shape ${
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
