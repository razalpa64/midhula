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
    setSceneState((s) =>
      s.active === index ? s : { prev: s.active, active: index }
    );
  };

  const activeScene = HERO_SCENES[sceneState.active];
  const totalStr = String(HERO_SCENES.length).padStart(2, "0");

  return (
    <section
      id="home"
      className="relative px-3 pb-6 pt-2 sm:px-6 sm:pb-8 sm:pt-4 lg:px-8"
    >
      <div className="mx-auto max-w-[1380px]">
        {/* Crisp Editorial Headline */}
        <div className="grid items-end gap-4 pb-4 sm:gap-6 sm:pb-5 lg:grid-cols-12 lg:pb-6">
          <div className="lg:col-span-8">
            <p className="mb-2 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[var(--text-muted)] sm:mb-3">
              <MapPinIcon className="h-3.5 w-3.5 text-[var(--text-main)]" />
              <span>{BRAND_INFO.shortLocation}</span>
            </p>

            <h1 className="text-[clamp(2.1rem,5.4vw,4.9rem)] font-medium leading-[0.97] tracking-[-0.04em] text-[var(--text-main)]">
              The colourful world of{" "}
              <span className="font-serif italic font-normal tracking-[-0.015em]">
                Midhula Farm Hut
              </span>
            </h1>
          </div>

          <div className="flex flex-col gap-3.5 sm:gap-4 lg:col-span-4 lg:pb-1">
            <p className="max-w-md text-sm leading-relaxed text-[var(--text-muted)] sm:text-[15px]">
              Discover vibrant ornamental fish from our farm in Thrissur,
              Kerala. Explore varieties and enquire about current availability.
            </p>

            <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center">
              <ShapePillLink
                href="#collection"
                label="Explore Fish"
                variant="lime"
                className="w-full sm:w-auto"
                icon={<ArrowRightIcon className="h-4 w-4" />}
              />
              <ShapePillLink
                href={BRAND_INFO.defaultWhatsappUrl}
                label="WhatsApp"
                variant="outline"
                external
                className="w-full sm:w-auto"
                icon={<WhatsAppIcon className="h-4 w-4" />}
              />
            </div>
          </div>
        </div>

        {/* Above-the-fold calibrated native 16:9 Showreel Stage */}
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
          className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-[22px] bg-[#0b0d0c] sm:aspect-[16/9] sm:max-h-[60vh] sm:rounded-[32px] lg:max-h-[540px] lg:rounded-[36px]"
        >
          <div
            ref={parallaxRef}
            className="absolute -top-6 bottom-0 left-0 right-0 will-change-transform"
          >
            {HERO_SCENES.map((scene, idx) => {
              const isActive = idx === sceneState.active;
              const isPrev = idx === sceneState.prev && idx !== sceneState.active;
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
                    sizes="(max-width: 1440px) 100vw, 1380px"
                    style={{ objectPosition: scene.objectPosition ?? "center" }}
                    className={`object-cover ${
                      isActive ? "animate-ken-burns" : "scale-100"
                    }`}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/62 via-transparent to-transparent"
                  />
                </div>
              );
            })}
          </div>

          {/* Minimal Bottom-Left Caption (Full-width on mobile, above dots) */}
          <div className="pointer-events-none absolute inset-x-4 bottom-9 z-10 text-white sm:inset-x-auto sm:bottom-8 sm:left-8 sm:max-w-md">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#d0ff71]">
              {activeScene.index} / {totalStr} — {activeScene.label}
            </p>
            <p className="mt-1 line-clamp-2 text-[13px] font-medium leading-snug text-white/95 sm:mt-1.5 sm:line-clamp-none sm:text-xl">
              {activeScene.caption}
            </p>
          </div>

          {/* Minimal Bottom-Right Concave Cutout Scene Switcher (Desktop/Tablet) */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="absolute bottom-0 right-0 z-10 hidden sm:block"
          >
            <div className="relative flex items-center gap-1.5 rounded-tl-[24px] bg-[var(--page-bg)] pb-2 pl-4 pr-2 pt-3 transition-colors duration-400">
              <CornerFillet
                size={22}
                fill="var(--page-bg)"
                className="absolute -top-[22px] right-0 rotate-180"
              />
              <CornerFillet
                size={22}
                fill="var(--page-bg)"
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
                    className={`relative min-h-[44px] min-w-[44px] overflow-hidden rounded-full px-3 py-2 font-mono text-xs font-semibold tracking-wider transition-colors duration-300 ${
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

          {/* Clean Mobile Dots Row (full width below caption, zero overlap) */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="absolute bottom-3.5 left-4 z-10 flex items-center gap-1.5 sm:hidden"
          >
            {HERO_SCENES.map((scene, idx) => (
              <button
                key={scene.id}
                type="button"
                aria-label={`View scene ${scene.label}`}
                onClick={() => handleSelectScene(idx)}
                className="flex h-6 items-center px-0.5"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-300 ${
                    idx === sceneState.active
                      ? "w-6 bg-[#d0ff71]"
                      : "w-1.5 bg-white/55"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
