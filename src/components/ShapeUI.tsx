"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUpRightIcon } from "./Icons";

/**
 * Pixel-perfect concave inverted border-radius SVG corner fillet.
 * Place flush against notched corner tabs to match MadeByShape's cutout geometry.
 */
interface CornerFilletProps {
  className?: string;
  size?: number;
  fill?: string;
  stroke?: string;
}

export function CornerFillet({
  className = "",
  size = 24,
  fill = "var(--page-bg)",
  stroke,
}: CornerFilletProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none block shrink-0 ${className}`}
    >
      <path d="M-1 -1H25V0C10.7452 0 0 10.7452 0 25H-1V-1Z" fill={fill} />
      {stroke && (
        <path
          d="M24 0.5C11.0213 0.5 0.5 11.0213 0.5 24"
          stroke={stroke}
          strokeWidth={1}
          fill="none"
          vectorEffect="non-scaling-stroke"
          className="transition-[stroke] duration-350 ease-shape group-hover:stroke-[#d0ff71]"
        />
      )}
    </svg>
  );
}

/**
 * Signature MadeByShape dual-layer rolling pill button with animated icon disc.
 */
interface ShapePillLinkProps {
  href: string;
  label: string;
  variant?: "lime" | "obsidian" | "outline" | "light";
  external?: boolean;
  icon?: ReactNode;
  className?: string;
  cursorText?: string;
  onClick?: () => void;
}

export function ShapePillLink({
  href,
  label,
  variant = "lime",
  external = false,
  icon,
  className = "",
  cursorText,
  onClick,
}: ShapePillLinkProps) {
  const styles =
    variant === "lime"
      ? "bg-[#d0ff71] text-[#0b0d0c] hover:bg-[#befa45]"
      : variant === "obsidian"
      ? "bg-[#0b0d0c] text-[#f4f5f2] dark:bg-[#f4f5f2] dark:text-[#0b0d0c]"
      : variant === "light"
      ? "bg-white/95 text-[#0b0d0c] hover:bg-[#d0ff71]"
      : "border border-[var(--border-strong)] bg-transparent text-[var(--text-main)] hover:bg-[var(--surface-muted)]";

  const discStyles =
    variant === "lime"
      ? "bg-[#0b0d0c] text-[#d0ff71]"
      : variant === "obsidian"
      ? "bg-[#d0ff71] text-[#0b0d0c]"
      : variant === "light"
      ? "bg-[#0b0d0c] text-[#d0ff71]"
      : "bg-[#d0ff71] text-[#0b0d0c]";

  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      onClick={onClick}
      data-cursor={cursorText}
      className={`group/pill inline-flex min-h-[46px] max-w-full items-center justify-between gap-3 rounded-full py-1.5 pl-5 pr-1.5 text-[13px] font-semibold tracking-tight transition-colors duration-300 ease-shape sm:min-h-[48px] sm:pl-6 sm:text-sm ${styles} ${className}`}
    >
      <span className="relative inline-flex min-w-0 overflow-hidden leading-tight">
        <span className="inline-flex items-center gap-2 truncate transition-transform duration-500 ease-shape group-hover/pill:-translate-y-full">
          {label}
        </span>
        <span
          aria-hidden="true"
          className="absolute inset-0 inline-flex translate-y-full items-center gap-2 truncate transition-transform duration-500 ease-shape group-hover/pill:translate-y-0"
        >
          {label}
        </span>
      </span>

      <span
        className={`relative inline-flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full transition-transform duration-500 ease-shape group-hover/pill:scale-105 sm:h-9 sm:w-9 ${discStyles}`}
      >
        <span className="transition-transform duration-500 ease-shape group-hover/pill:translate-x-5 group-hover/pill:-translate-y-5">
          {icon ?? <ArrowUpRightIcon className="h-4 w-4" />}
        </span>
        <span
          aria-hidden="true"
          className="absolute -translate-x-5 translate-y-5 transition-transform duration-500 ease-shape group-hover/pill:translate-x-0 group-hover/pill:translate-y-0"
        >
          {icon ?? <ArrowUpRightIcon className="h-4 w-4" />}
        </span>
      </span>
    </a>
  );
}

/**
 * Scroll-linked #D0FF71 top reading progress bar.
 */
export function ScrollProgressRail() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct =
        docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${pct})`;
      }
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 right-0 top-0 z-50 h-[2.5px] bg-transparent"
    >
      <div
        ref={barRef}
        className="h-full origin-left bg-[#d0ff71] shadow-[0_0_8px_rgba(208,255,113,0.6)]"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}

/**
 * Smooth IntersectionObserver scroll reveal container.
 */
export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal-base ${visible ? "is-visible" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * Desktop-only floating magnetic label cursor inspired by MadeByShape.
 * Fixes:
 * - Zero fly-in from offscreen on first move (snaps immediately on initial pointer entry).
 * - Scroll-synced label lookup via document.elementFromPoint (never stuck on stale labels).
 * - Preserves display text while fading out (no empty lime-dot flash).
 * - Safely guards non-Element targets, input fields, blur, and visibilitychange.
 * - Demand-driven rAF loop (zero wasted frames when idle).
 */
export function CustomCursor() {
  const pillRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef({
    x: 0,
    y: 0,
    tx: 0,
    ty: 0,
    clientX: -1,
    clientY: -1,
    initialized: false,
    rafId: 0,
    activeLabel: null as string | null,
  });

  const [cursorState, setCursorState] = useState<{
    visible: boolean;
    text: string;
  }>({ visible: false, text: "" });

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      !window.matchMedia("(pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const s = stateRef.current;

    const applyLabel = (next: string | null) => {
      if (next === s.activeLabel) return;
      s.activeLabel = next;
      if (next) {
        setCursorState({ visible: true, text: next });
      } else {
        setCursorState((prev) => ({ ...prev, visible: false }));
      }
    };

    const resolveCursorLabel = (el: Element | null): string | null => {
      if (!el) return null;
      if (el.closest("input, textarea, select, [contenteditable='true']")) {
        return null;
      }
      const tagged = el.closest("[data-cursor]");
      if (!tagged) return null;
      return tagged.getAttribute("data-cursor") || null;
    };

    const applyTransform = () => {
      if (pillRef.current) {
        pillRef.current.style.transform = `translate3d(${s.x}px, ${s.y}px, 0) translate(-50%, -135%)`;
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
      s.x += dx * 0.22;
      s.y += dy * 0.22;
      applyTransform();
      s.rafId = window.requestAnimationFrame(tick);
    };

    const scheduleTick = () => {
      if (!s.rafId) {
        s.rafId = window.requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") {
        applyLabel(null);
        return;
      }

      s.clientX = e.clientX;
      s.clientY = e.clientY;
      s.tx = e.clientX;
      s.ty = e.clientY;

      if (!s.initialized) {
        s.initialized = true;
        s.x = e.clientX;
        s.y = e.clientY;
        applyTransform();
      } else {
        scheduleTick();
      }

      const targetEl =
        e.target instanceof Element
          ? e.target
          : document.elementFromPoint(e.clientX, e.clientY);
      applyLabel(resolveCursorLabel(targetEl));
    };

    const onScroll = () => {
      if (!s.initialized || s.clientX < 0 || s.clientY < 0) return;
      const elUnderPointer = document.elementFromPoint(s.clientX, s.clientY);
      applyLabel(resolveCursorLabel(elUnderPointer));
    };

    const hideCursor = () => applyLabel(null);

    const onVisibilityChange = () => {
      if (document.hidden) hideCursor();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("blur", hideCursor);
    document.documentElement.addEventListener("mouseleave", hideCursor);
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      if (s.rafId) window.cancelAnimationFrame(s.rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("blur", hideCursor);
      document.documentElement.removeEventListener("mouseleave", hideCursor);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return (
    <div
      ref={pillRef}
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 top-0 z-[60] hidden items-center whitespace-nowrap rounded-full bg-[#d0ff71] px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-[#0b0d0c] shadow-[0_12px_28px_rgba(0,0,0,0.28)] transition-opacity duration-200 ease-shape md:inline-flex ${
        cursorState.visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <span>{cursorState.text}</span>
    </div>
  );
}
