"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { BRAND_INFO, HERO_SCENES } from "@/data/farmData";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  MapPinIcon,
  WhatsAppIcon,
} from "./Icons";
import { CornerFillet, ShapePillLink } from "./ShapeUI";

const SCENE_DURATION_MS = 6000;

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState(0);
  const [scrollY, setScrollY] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((current) => {
        setPrevIndex(current);
        return (current + 1) % HERO_SCENES.length;
      });
    }, SCENE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [activeIndex]);

  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        setScrollY(Math.min(window.scrollY, 800));
        rafId = 0;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleSelectScene = (index: number) => {
    if (index === activeIndex) return;
    setPrevIndex(activeIndex);
    setActiveIndex(index);
  };

  const activeScene = HERO_SCENES[activeIndex];
  const parallaxY = scrollY * 0.14;
  const parallaxScale = 1 + scrollY * 0.00018;

  return (
    <section
      id="home"
      className="relative px-3 pb-10 pt-5 sm:px-5 sm:pb-14 sm:pt-8"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Editorial Monumental Top Grid */}
        <div className="grid items-end gap-6 pb-7 lg:grid-cols-12 lg:pb-9">
          <div className="lg:col-span-8">
            <div className="mb-4 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-card)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-main)]">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#68d94b] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#4abf2b]" />
                </span>
                <span>Live Ornamental Fish Farm</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--surface-muted)] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
                <MapPinIcon className="h-3.5 w-3.5 text-[var(--text-main)]" />
                <span>{BRAND_INFO.shortLocation}</span>
              </span>
            </div>

            <h1 className="text-[clamp(2.65rem,6.6vw,6.25rem)] font-medium leading-[0.94] tracking-[-0.045em] text-[var(--text-main)]">
              The colourful world of{" "}
              <span className="font-serif italic font-normal tracking-[-0.02em]">
                Midhula Farm Hut
              </span>
            </h1>
          </div>

          <div className="flex flex-col justify-end gap-5 lg:col-span-4 lg:pb-2">
            <p className="max-w-md text-[15px] leading-relaxed text-[var(--text-muted)] sm:text-base">
              Discover vibrant ornamental fish from our farm in Thrissur,
              Kerala. Explore our varieties, Malayalam care guides, and enquire
              directly about current availability.
            </p>

            <div className="flex flex-wrap items-center gap-2.5">
              <ShapePillLink
                href="#collection"
                label="Explore Fish"
                variant="lime"
                cursorText="EXPLORE"
                icon={<ArrowRightIcon className="h-4 w-4" />}
              />
              <ShapePillLink
                href={BRAND_INFO.defaultWhatsappUrl}
                label="Order on WhatsApp"
                variant="outline"
                external
                cursorText="CHAT ↗"
                icon={<WhatsAppIcon className="h-4 w-4" />}
              />
            </div>
          </div>
        </div>

        {/* Monumental Rounded Showreel Frame with MadeByShape Inverted Corner Cutouts */}
        <div
          ref={stageRef}
          data-cursor="NEXT SCENE"
          onClick={() =>
            handleSelectScene((activeIndex + 1) % HERO_SCENES.length)
          }
          className="group relative aspect-[16/11] w-full cursor-pointer overflow-hidden rounded-[28px] bg-[#0b0d0c] sm:aspect-[16/9] lg:aspect-[21/10] sm:rounded-[36px]"
        >
          {/* Animated Multi-Scene Curtain Wipe Stack */}
          <div
            className="absolute inset-0 will-change-transform"
            style={{
              transform: `translate3d(0, ${parallaxY}px, 0) scale(${parallaxScale})`,
            }}
          >
            {HERO_SCENES.map((scene, idx) => {
              const isActive = idx === activeIndex;
              const isPrev = idx === prevIndex && idx !== activeIndex;

              return (
                <div
                  key={scene.id}
                  style={{
                    zIndex: isActive ? 3 : isPrev ? 2 : 1,
                    clipPath: isActive
                      ? "inset(0% 0% 0% 0%)"
                      : isPrev
                      ? "inset(0% 0% 0% 0%)"
                      : "inset(0% 0% 0% 100%)",
                    transition: isActive
                      ? "clip-path 0.95s cubic-bezier(0.76, 0, 0.24, 1), opacity 0.6s ease"
                      : "none",
                  }}
                  className={`absolute inset-0 overflow-hidden ${
                    isActive || isPrev ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <Image
                    src={scene.imageSrc}
                    alt={scene.imageAlt}
                    fill
                    priority={idx === 0}
                    sizes="(max-width: 1440px) 100vw, 1440px"
                    style={{ objectPosition: scene.objectPosition ?? "center" }}
                    className={`object-cover ${
                      isActive ? "animate-ken-burns" : "scale-105"
                    }`}
                  />
                  {/* Subtle editorial readability gradient */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/15"
                  />
                </div>
              );
            })}
          </div>

          {/* Top-Left Inverted Corner Cutout Tab — Brand Meta */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="absolute left-0 top-0 z-10 hidden sm:block"
          >
            <div className="relative flex items-center gap-3 rounded-br-[24px] bg-[var(--surface-bg)] px-5 pb-3 pt-2 text-[var(--text-main)] transition-colors duration-450">
              <div className="relative h-9 w-9 overflow-hidden rounded-full border border-black/10 bg-[#0b0d0c]">
                <Image
                  src="/images/brand/logo-transparent.png"
                  alt="Midhula Farm Hut Crest"
                  fill
                  sizes="36px"
                  className="object-contain p-0.5"
                />
              </div>
              <div className="leading-tight">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em]">
                  91.6K YT · 28.7K+ IG
                </p>
                <p className="text-xs text-[var(--text-muted)]">
                  729 fish care &amp; breeding videos
                </p>
              </div>
              {/* Right Concave Fillet */}
              <CornerFillet
                size={24}
                className="absolute -right-[24px] top-0"
              />
              {/* Bottom Concave Fillet */}
              <CornerFillet
                size={24}
                className="absolute -bottom-[24px] left-0"
              />
            </div>
          </div>

          {/* Top-Right Orbital Badge */}
          <a
            href="#collection"
            onClick={(e) => e.stopPropagation()}
            aria-label="Scroll to fish collection"
            className="absolute right-4 top-4 z-10 hidden h-24 w-24 items-center justify-center rounded-full border border-white/20 bg-black/35 backdrop-blur-md transition-transform duration-500 ease-shape hover:scale-105 hover:border-[#d0ff71] md:flex"
          >
            <svg
              viewBox="0 0 100 100"
              className="animate-spin-slow h-20 w-20 text-white/90"
              aria-hidden="true"
            >
              <defs>
                <path
                  id="heroOrbitPath"
                  d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                />
              </defs>
              <text
                fill="currentColor"
                fontSize="8.8"
                fontWeight="600"
                letterSpacing="2.4"
              >
                <textPath href="#heroOrbitPath">
                  MIDHULA FARM HUT • THRISSUR •
                </textPath>
              </text>
            </svg>
            <span className="absolute inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#d0ff71] text-[#0b0d0c]">
              <ArrowUpRightIcon className="h-4 w-4" />
            </span>
          </a>

          {/* Bottom-Left Active Scene Caption */}
          <div className="absolute bottom-5 left-5 z-10 max-w-md pr-4 text-white sm:bottom-8 sm:left-8">
            <p className="inline-flex items-center gap-2 rounded-full bg-black/45 px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-[#d0ff71] backdrop-blur-md">
              <span>{activeScene.index} / 04</span>
              <span className="text-white/40">•</span>
              <span className="text-white">{activeScene.label}</span>
            </p>
            <p className="mt-2.5 text-base font-medium leading-snug text-white/95 sm:text-xl">
              {activeScene.caption}
            </p>
            <p className="mt-1 text-[11px] font-mono uppercase tracking-wider text-white/60">
              {BRAND_INFO.primaryPhoneDisplay} · Kerala &amp; All-India Live Fish Courier · Representative Showcase
            </p>
          </div>

          {/* Bottom-Right Inverted Corner Cutout Tab — Interactive Scene Switcher */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="absolute bottom-0 right-0 z-10 hidden sm:block"
          >
            <div className="relative flex items-center gap-2 rounded-tl-[26px] bg-[var(--surface-bg)] px-4 pb-2 pt-3 transition-colors duration-450">
              {/* Top-Right Concave Fillet */}
              <CornerFillet
                size={24}
                className="absolute -top-[24px] right-0 rotate-180"
              />
              {/* Bottom-Left Concave Fillet */}
              <CornerFillet
                size={24}
                className="absolute -left-[24px] bottom-0 rotate-180"
              />

              {HERO_SCENES.map((scene, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={scene.id}
                    type="button"
                    aria-label={`View scene ${scene.index}: ${scene.label}`}
                    onClick={() => handleSelectScene(idx)}
                    className={`group/tab relative flex flex-col items-start overflow-hidden rounded-full px-3.5 py-2 text-left transition-all duration-300 ease-shape ${
                      isActive
                        ? "bg-[#0b0d0c] text-white dark:bg-[#d0ff71] dark:text-[#0b0d0c]"
                        : "bg-[var(--surface-muted)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
                    }`}
                  >
                    <span className="font-mono text-[10px] font-semibold leading-none tracking-wider">
                      {scene.index}
                    </span>
                    <span className="mt-1 text-[11px] font-semibold leading-none">
                      {scene.label.split(" ")[0]}
                    </span>
                    {isActive && (
                      <span
                        key={activeIndex}
                        className="animate-hero-progress absolute bottom-0 left-0 right-0 h-[3px] bg-[#d0ff71] dark:bg-[#0b0d0c]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mobile Scene Switcher Dots */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="absolute bottom-4 right-4 z-10 flex items-center gap-1.5 sm:hidden"
          >
            {HERO_SCENES.map((scene, idx) => (
              <button
                key={scene.id}
                type="button"
                aria-label={`View scene ${scene.label}`}
                onClick={() => handleSelectScene(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === activeIndex
                    ? "w-7 bg-[#d0ff71]"
                    : "w-1.5 bg-white/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
