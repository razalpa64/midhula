"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { BRAND_INFO, HERO_SCENES } from "@/data/farmData";
import { ArrowRightIcon, MapPinIcon, WhatsAppIcon } from "./Icons";
import { CornerFillet, ShapePillLink } from "./ShapeUI";

const SCENE_DURATION_MS = 6000;

export function HeroSection() {
  const [sceneState, setSceneState] = useState({ active: 0, prev: 0 });
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSceneState((s) => ({
        prev: s.active,
        active: (s.active + 1) % HERO_SCENES.length,
      }));
    }, SCENE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [sceneState.active]);

  // Direct DOM parallax — zero React re-renders during scroll
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let rafId = 0;

    const applyParallax = () => {
      if (parallaxRef.current) {
        const y = Math.min(window.scrollY, 700) * 0.08;
        parallaxRef.current.style.transform = `translate3d(0, ${y}px, 0)`;
      }
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(applyParallax);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleSelectScene = (index: number) => {
    setSceneState((s) => (s.active === index ? s : { prev: s.active, active: index }));
  };

  const activeScene = HERO_SCENES[sceneState.active];
  const totalStr = String(HERO_SCENES.length).padStart(2, "0");

  return (
    <section
      id="home"
      className="relative px-3 pb-6 pt-4 sm:px-6 sm:pb-10 sm:pt-7 lg:px-8"
    >
      <div className="mx-auto max-w-[1380px]">
        {/* Crisp Editorial Headline */}
        <div className="grid items-end gap-5 pb-6 sm:gap-8 sm:pb-8 lg:grid-cols-12 lg:pb-10">
          <div className="lg:col-span-8">
            <p className="mb-3 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)] sm:mb-4 sm:text-[11px]">
              <MapPinIcon className="h-3.5 w-3.5 text-[var(--text-main)]" />
              <span>{BRAND_INFO.shortLocation}</span>
            </p>

            <h1 className="text-[clamp(2.15rem,6.2vw,5.75rem)] font-medium leading-[0.98] tracking-[-0.04em] text-[var(--text-main)]">
              The colourful world of{" "}
              <span className="font-serif italic font-normal tracking-[-0.015em]">
                Midhula Farm Hut
              </span>
            </h1>
          </div>

          <div className="flex flex-col gap-4 sm:gap-5 lg:col-span-4 lg:pb-1">
            <p className="max-w-md text-[14px] leading-relaxed text-[var(--text-muted)] sm:text-base">
              Discover vibrant ornamental fish from our farm in Thrissur,
              Kerala. Explore varieties and enquire about current availability.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              <ShapePillLink
                href="#collection"
                label="Explore Fish"
                variant="lime"
                icon={<ArrowRightIcon className="h-4 w-4" />}
              />
              <ShapePillLink
                href={BRAND_INFO.defaultWhatsappUrl}
                label="WhatsApp"
                variant="outline"
                external
                icon={<WhatsAppIcon className="h-4 w-4" />}
              />
            </div>
          </div>
        </div>

        {/* Restored Signature MadeByShape Hero Showreel Layout */}
        <div
          data-cursor="NEXT SCENE"
          role="button"
          tabIndex={0}
          aria-label={`Hero showcase: ${activeScene.label}. Activate to view next scene.`}
          onClick={() =>
            handleSelectScene((sceneState.active + 1) % HERO_SCENES.length)
          }
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleSelectScene((sceneState.active + 1) % HERO_SCENES.length);
            }
          }}
          className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-[22px] bg-[#0b0d0c] sm:aspect-[16/9] sm:rounded-[32px] lg:aspect-[21/10] lg:rounded-[36px]"
        >
          <div
            ref={parallaxRef}
            className="absolute -top-6 bottom-0 left-0 right-0 will-change-transform"
          >
            {HERO_SCENES.map((scene, idx) => {
              const isActive = idx === sceneState.active;
              const isPrev = idx === sceneState.prev && idx !== sceneState.active;
              // Varied MadeByShape curtain transition pattern per scene
              const hiddenClip =
                idx % 3 === 0
                  ? "inset(0% 0% 0% 100%)"
                  : idx % 3 === 1
                  ? "inset(100% 0% 0% 0%)"
                  : "inset(0% 100% 0% 0%)";

              return (
                <div
                  key={scene.id}
                  style={{
                    zIndex: isActive ? 3 : isPrev ? 2 : 1,
                    clipPath:
                      isActive || isPrev ? "inset(0% 0% 0% 0%)" : hiddenClip,
                    transition: isActive
                      ? "clip-path 0.92s cubic-bezier(0.76, 0, 0.24, 1), opacity 0.55s ease"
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
                    unoptimized
                    priority={idx === 0}
                    sizes="100vw"
                    style={{ objectPosition: scene.objectPosition ?? "center" }}
                    className={`object-cover ${
                      isActive ? "animate-ken-burns" : "scale-100"
                    }`}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/72 via-black/15 to-black/10"
                  />
                </div>
              );
            })}
          </div>

          {/* Top-Left Inverted Corner Cutout Brand Badge (Desktop/Tablet) */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="absolute left-0 top-0 z-10 hidden sm:block"
          >
            <div className="relative flex items-center gap-3 rounded-br-[24px] bg-[var(--surface-bg)] pb-2.5 pl-4 pr-5 pt-2 text-[var(--text-main)] transition-colors duration-450">
              <div className="relative h-8 w-8 overflow-hidden rounded-full border border-black/10 bg-[#0b0d0c]">
                <Image
                  src="/images/brand/logo-transparent.png"
                  alt="Midhula Farm Hut Crest"
                  fill
                  sizes="32px"
                  className="object-contain p-0.5"
                />
              </div>
              <div className="leading-tight">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em]">
                  91.6K YT · 28.7K+ IG
                </p>
                <p className="text-[11px] text-[var(--text-muted)]">
                  729 fish care &amp; breeding videos
                </p>
              </div>
              <CornerFillet
                size={22}
                className="absolute -right-[22px] top-0"
              />
              <CornerFillet
                size={22}
                className="absolute -bottom-[22px] left-0"
              />
            </div>
          </div>

          {/* Top-Right Orbital Badge (Desktop) */}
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
              <ArrowRightIcon className="h-4 w-4 rotate-90" />
            </span>
          </a>

          {/* Bottom-Left Active Scene Caption (Responsive safe spacing) */}
          <div className="pointer-events-none absolute bottom-4 left-4 right-24 z-10 text-white sm:bottom-7 sm:left-8 sm:right-auto sm:max-w-md">
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#d0ff71] sm:text-[11px]">
              {activeScene.index} / {totalStr} — {activeScene.label}
            </p>
            <p className="mt-1 text-sm font-medium leading-snug text-white/95 sm:mt-1.5 sm:text-lg">
              {activeScene.caption}
            </p>
          </div>

          {/* Bottom-Right Concave Cutout Scene Switcher (Desktop/Tablet) */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="absolute bottom-0 right-0 z-10 hidden sm:block"
          >
            <div className="relative flex items-center gap-1.5 rounded-tl-[24px] bg-[var(--surface-bg)] pb-1.5 pl-3.5 pr-1.5 pt-2.5 transition-colors duration-450">
              <CornerFillet
                size={22}
                className="absolute -top-[22px] right-0 rotate-180"
              />
              <CornerFillet
                size={22}
                className="absolute -left-[22px] bottom-0 rotate-180"
              />

              {HERO_SCENES.map((scene, idx) => {
                const isActive = idx === sceneState.active;
                return (
                  <button
                    key={scene.id}
                    type="button"
                    aria-label={`View scene ${scene.index}: ${scene.label}`}
                    onClick={() => handleSelectScene(idx)}
                    className={`relative overflow-hidden rounded-full px-3 py-1.5 font-mono text-[10px] font-semibold tracking-wider transition-colors duration-300 md:px-3.5 md:py-2 md:text-[11px] ${
                      isActive
                        ? "bg-[#0b0d0c] text-white dark:bg-[#d0ff71] dark:text-[#0b0d0c]"
                        : "bg-[var(--surface-muted)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
                    }`}
                  >
                    <span>{scene.index}</span>
                    {isActive && (
                      <span
                        key={sceneState.active}
                        className="animate-hero-progress absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#d0ff71] dark:bg-[#0b0d0c]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Clean Mobile Dots (Never overlaps bottom-left caption) */}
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
                  idx === sceneState.active
                    ? "w-6 bg-[#d0ff71]"
                    : "w-1.5 bg-white/55"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
