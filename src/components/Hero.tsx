"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { preload } from "react-dom";
import { BRAND_INFO } from "@/data/farmData";
import { useSmoothScroll } from "./SmoothScroll";
import { EASE, Magnetic } from "./ui";

export function Hero({ onShop }: { onShop?: () => void }) {
  // The poster is the first thing painted on a phone while the video loads. Fetch it early.
  preload("/images/generated/hero-wander.jpg", { as: "image", fetchPriority: "high" });
  const lenis = useSmoothScroll();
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
          className="block h-[clamp(280px,40svh,360px)] w-full object-cover object-center md:aspect-[16/8.6] md:h-auto"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/generated/hero-wander.jpg"
          aria-label="Farm video of Midhula Farm Hut ponds"
        >
          <source src="/videos/hero-mobile.mp4" type="video/mp4" media="(max-width: 767px)" />
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-navy/40 via-navy/35 to-navy/70" />

        <div className="absolute inset-0 flex flex-col items-center justify-end px-5 pb-5 text-center text-white md:justify-center md:px-8 md:pb-0">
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
              Farm-bred ornamental fish from Nooluvally, Thrissur — add to your bag,
              confirm live price on WhatsApp, oxygen-packed to your tank.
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
                className="inline-flex min-h-11 items-center rounded-full bg-white px-7 py-2.5 text-sm font-semibold text-navy shadow-lg shadow-navy/20 md:px-6 md:py-3"
              >
                Shop
              </button>
            </Magnetic>
            <Magnetic>
              <button
                type="button"
                onClick={() => go("#how")}
                className="hidden min-h-11 items-center rounded-full border border-white/90 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm md:inline-flex"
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
