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
      className="relative px-4 pb-16 pt-8 sm:px-6 sm:pb-24 sm:pt-12 lg:px-8"
    >
      <div className="mx-auto max-w-[1380px]">
        {/* Calm, Airy Editorial Headline */}
        <div className="grid items-end gap-8 pb-10 lg:grid-cols-12 lg:pb-14">
          <div className="lg:col-span-8">
            <p className="mb-5 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
              <MapPinIcon className="h-3.5 w-3.5 text-[var(--text-main)]" />
              <span>{BRAND_INFO.shortLocation}</span>
            </p>

            <h1 className="text-[clamp(2.6rem,6vw,5.6rem)] font-medium leading-[0.98] tracking-[-0.04em] text-[var(--text-main)]">
              The colourful world of{" "}
              <span className="font-serif italic font-normal tracking-[-0.015em]">
                Midhula Farm Hut
              </span>
            </h1>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-4 lg:pb-2">
            <p className="max-w-md text-[15px] leading-relaxed text-[var(--text-muted)] sm:text-base">
              Discover vibrant ornamental fish from our farm in Thrissur,
              Kerala. Explore varieties and enquire about current availability.
            </p>

            <div className="flex flex-wrap items-center gap-3">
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

        {/* Crisp Native 16:9 Showreel Stage (Zero competing corner clutter) */}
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
          className="relative aspect-[16/9] max-h-[700px] w-full cursor-pointer overflow-hidden rounded-[28px] bg-[#0b0d0c] sm:rounded-[36px]"
        >
          <div
            ref={parallaxRef}
            className="absolute -top-6 bottom-0 left-0 right-0 will-change-transform"
          >
            {HERO_SCENES.map((scene, idx) => {
              const isActive = idx === sceneState.active;
              const isPrev = idx === sceneState.prev && idx !== sceneState.active;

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
                      ? "clip-path 0.9s cubic-bezier(0.76, 0, 0.24, 1), opacity 0.55s ease"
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
                    className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent"
                  />
                </div>
              );
            })}
          </div>

          {/* Minimal Bottom-Left Caption */}
          <div className="pointer-events-none absolute bottom-6 left-6 z-10 max-w-md pr-6 text-white sm:bottom-9 sm:left-9">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#d0ff71]">
              {activeScene.index} / {totalStr} — {activeScene.label}
            </p>
            <p className="mt-2 text-base font-medium leading-snug text-white/95 sm:text-xl">
              {activeScene.caption}
            </p>
          </div>

          {/* Minimal Bottom-Right Concave Cutout Scene Switcher */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="absolute bottom-0 right-0 z-10"
          >
            <div className="relative flex items-center gap-2 rounded-tl-[24px] bg-[var(--surface-bg)] pb-2 pl-4 pr-2 pt-3 transition-colors duration-450">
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
                    className={`relative overflow-hidden rounded-full px-4 py-2 font-mono text-[11px] font-semibold tracking-wider transition-colors duration-300 ${
                      isActive
                        ? "bg-[#0b0d0c] text-white dark:bg-[#d0ff71] dark:text-[#0b0d0c]"
                        : "bg-[var(--surface-muted)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
                    }`}
                  >
                    <span>
                      {scene.index} · {scene.label.split(" ")[0]}
                    </span>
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
        </div>
      </div>
    </section>
  );
}
