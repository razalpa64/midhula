"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { BRAND_INFO } from "@/data/farmData";
import { useSmoothScroll } from "./SmoothScroll";

export function Hero({
  onShop,
  onExploreFarm,
}: {
  onShop: () => void;
  onExploreFarm: () => void;
}) {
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

  return (
    <section id="top" className="px-4 pb-6 pt-2 md:px-8">
      <div
        className="relative mx-auto max-w-[1180px] overflow-hidden rounded-[28px] md:rounded-[36px]"
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          mx.set(((e.clientX - r.left) / r.width - 0.5) * 6);
          my.set(((e.clientY - r.top) / r.height - 0.5) * -5);
        }}
      >
        <img
          src="/images/generated/hero-wander.jpg"
          alt="Shade-netted ornamental fish ponds on a green Kerala hillside above a reservoir, with a farm cottage and coconut palms"
          className="aspect-[16/10] w-full object-cover md:aspect-[16/8.6]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/35 via-transparent to-navy/10" />

        <div className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center text-white">
          <motion.div
            style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
            className="relative"
          >
            <h1 className="relative text-[clamp(3.6rem,13vw,9.5rem)]">
              <span
                className="hero-depth-ghost font-display font-extrabold uppercase leading-[0.82] tracking-[-0.055em]"
                aria-hidden="true"
              >
                Colour
              </span>
              <span className="hero-depth relative inline-block">
                Colour
                <span className="absolute -right-7 top-1 font-display text-[clamp(0.85rem,1.8vw,1.25rem)] font-semibold tracking-[0.2em] text-white/90 md:-right-11">
                  KL
                </span>
              </span>
            </h1>
          </motion.div>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/95 drop-shadow md:text-base">
            Discover farm-bred ornamental fish across Thrissur — live pricing,
            local care, and oxygen-packed dispatch in one place.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => go("#collection", onShop)}
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-navy shadow-lg shadow-navy/15"
            >
              Shop the collection
            </button>
            <button
              onClick={() => go("#why", onExploreFarm)}
              className="rounded-full border border-white/80 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm"
            >
              Explore the farm
            </button>
          </div>
        </div>
      </div>
      <p className="sr-only">{BRAND_INFO.tagline}</p>
    </section>
  );
}
