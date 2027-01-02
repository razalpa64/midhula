"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { preload } from "react-dom";
import { BRAND_INFO } from "@/data/farmData";
import { useSmoothScroll } from "./SmoothScroll";
import { EASE, Magnetic } from "./ui";
import { useIsDark } from "./ThemeToggle";

export function Hero({ onShop }: { onShop?: () => void }) {
  // The poster is the first thing painted on a phone while the video loads. Fetch it early.
  preload("/images/generated/hero-wander.jpg", { as: "image", fetchPriority: "high" });
  const lenis = useSmoothScroll();
  const dark = useIsDark();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(my, { stiffness: 60, damping: 18 });
  const ry = useSpring(mx, { stiffness: 60, damping: 18 });

  const go = (id: string, fn?: () => void) => {
    fn?.();
    const el = document.querySelector(id);
    if (!el) return;
    if (lenis) lenis.scrollTo(el as HTMLElement, { offset: -80, duration: 1.2 });
    else (el as HTMLElement).scrollIntoView({ behavior: "smooth" });
  };

  const shop = () => (onShop ? onShop() : go("#shop"));

  return (
    <section id="top" className="px-3 pb-2 pt-2 md:px-8 md:pb-6">
      <div
        className="relative mx-auto max-w-[1180px] overflow-hidden rounded-[22px] md:rounded-[36px]"
        onPointerMove={(e) => {
          if (window.matchMedia("(pointer: coarse)").matches) return;
          const r = e.currentTarget.getBoundingClientRect();
          mx.set(((e.clientX - r.left) / r.width - 0.5) * 6);
          my.set(((e.clientY - r.top) / r.height - 0.5) * -5);
        }}
      >
        <video
          key={dark ? "dark" : "light"}
          className="block h-[clamp(280px,40svh,360px)] w-full object-cover object-center md:aspect-[16/8.6] md:h-auto"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/generated/hero-wander.jpg"
          aria-label="Farm video of Midhula Farm Hut ponds"
        >
          {/* Dark theme plays its own video on every screen size. If that file is missing, the
              browser falls through to the light video below, so the hero never goes blank. */}
          {dark ? <source src="/videos/hero-dark.mp4" type="video/mp4" /> : null}
          <source src="/videos/hero-mobile.mp4" type="video/mp4" media="(max-width: 767px)" />
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>
        {/* Dark theme shows the video with no overlay. Light theme keeps its scrim. */}
        {dark ? null : <div className="absolute inset-0 bg-gradient-to-b from-scrim/40 via-scrim/35 to-scrim/70" />}

        <div className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center text-white md:px-8">
          <motion.div
            style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
            className="relative max-w-full"
          >
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.32em] text-white/85 md:mb-3 md:text-xs">
              Farm
            </p>
            <h1 className="relative">
              <span
                className="hero-depth-ghost font-display text-[clamp(2.4rem,12vw,7.2rem)] font-extrabold uppercase leading-[0.82] tracking-[-0.05em]"
                aria-hidden="true"
              >
                Midhula
              </span>
              <span className="hero-depth relative inline-block text-[clamp(2.4rem,12vw,7.2rem)]">
                Midhula
              </span>
              <span className="sr-only"> Farm Hut: farm-bred ornamental fish, Thrissur, Kerala</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: EASE }}
            className="mt-3 max-w-[16rem] text-[13px] leading-snug text-white/95 drop-shadow-md md:mt-4 md:max-w-xl md:text-base md:leading-relaxed"
          >
            <span className="md:hidden">Farm-bred ornamental fish · Thrissur</span>
            <span className="hidden md:inline">
              Farm-bred ornamental fish from Nooluvally, Thrissur — add to your bag, confirm live price on WhatsApp.
            </span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: EASE }}
            className="mt-5 flex flex-wrap items-center justify-center gap-2.5 md:mt-7 md:gap-3"
          >
            <Magnetic>
              <button
                type="button"
                onClick={shop}
                className="inline-flex min-h-11 items-center rounded-full bg-white px-7 py-2.5 text-sm font-semibold text-on-white shadow-lg shadow-navy/20 md:px-6 md:py-3"
              >
                Shop
              </button>
            </Magnetic>
            <Magnetic>
              <button
                type="button"
                onClick={() => go("#how")}
                className="inline-flex min-h-11 items-center rounded-full border border-white/90 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm"
              >
                How it works
              </button>
            </Magnetic>
          </motion.div>
        </div>
      </div>
      <p className="sr-only">
        {BRAND_INFO.name}. {BRAND_INFO.tagline}
      </p>
    </section>
  );
}
