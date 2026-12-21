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
}

export function CornerFillet({
  className = "",
  size = 24,
  fill = "var(--surface-bg)",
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
      <path d="M0 0H24C10.7452 0 0 10.7452 0 24V0Z" fill={fill} />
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
      className={`group/pill inline-flex min-h-[48px] items-center gap-3 rounded-full py-1.5 pl-6 pr-1.5 text-sm font-semibold tracking-tight transition-colors duration-300 ease-shape ${styles} ${className}`}
    >
      <span className="relative inline-flex h-5 overflow-hidden">
        <span className="inline-flex items-center gap-2 transition-transform duration-500 ease-shape group-hover/pill:-translate-y-full">
          {label}
        </span>
        <span
          aria-hidden="true"
          className="absolute inset-0 inline-flex translate-y-full items-center gap-2 transition-transform duration-500 ease-shape group-hover/pill:translate-y-0"
        >
          {label}
        </span>
      </span>

      <span
        className={`relative inline-flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full transition-transform duration-500 ease-shape group-hover/pill:scale-105 ${discStyles}`}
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
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setProgress(pct);
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 right-0 top-0 z-50 h-[3px] bg-transparent"
    >
      <div
        className="h-full origin-left bg-[#d0ff71] shadow-[0_0_10px_rgba(208,255,113,0.65)] transition-transform duration-100 ease-out"
        style={{ transform: `scaleX(${progress})` }}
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
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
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
 * Activates only on elements with `data-cursor="LABEL"`.
 */
export function CustomCursor() {
  const pillRef = useRef<HTMLDivElement>(null);
  const posRef = useRef({ x: -120, y: -120, tx: -120, ty: -120 });
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      !window.matchMedia("(pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let rafId = 0;

    const tick = () => {
      const p = posRef.current;
      p.x += (p.tx - p.x) * 0.18;
      p.y += (p.ty - p.y) * 0.18;
      if (pillRef.current) {
        pillRef.current.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) translate(-50%, -50%)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    const onMove = (e: MouseEvent) => {
      posRef.current.tx = e.clientX;
      posRef.current.ty = e.clientY;
      const target = (e.target as HTMLElement | null)?.closest("[data-cursor]");
      const nextLabel = target?.getAttribute("data-cursor") || null;
      setLabel((prev) => (prev === nextLabel ? prev : nextLabel));
    };

    const onLeave = () => setLabel(null);

    rafId = window.requestAnimationFrame(tick);
    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={pillRef}
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 top-0 z-[60] hidden items-center gap-1.5 rounded-full bg-[#d0ff71] px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0b0d0c] shadow-[0_12px_30px_rgba(0,0,0,0.28)] transition-[opacity,scale] duration-300 ease-shape md:inline-flex ${
        label ? "scale-100 opacity-100" : "scale-50 opacity-0"
      }`}
    >
      <span>{label}</span>
    </div>
  );
}
