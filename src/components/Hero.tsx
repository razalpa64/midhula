"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { BRAND_INFO } from "@/data/farmData";
import { useSmoothScroll } from "./SmoothScroll";
import { EASE, Magnetic } from "./ui";
import { PhotoStrip } from "./Marquee";

export function Hero({ onShop }: { onShop?: () => void }) {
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
    <section id="top">
      {/* Mobile — full-bleed viewport, not a rounded card */}
      <div className="md:hidden">
        <div className="relative h-[calc(100svh-4rem-env(safe-area-inset-top))] min-h-[28rem] w-full overflow-hidden">
          <img
            src="/images/generated/hero-wander.jpg"
            alt="Shade-netted ornamental fish ponds on a green Kerala hillside"
            className="absolute inset-0 size-full object-cover object-[center_35%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/35 to-navy/10" />
          <div className="absolute inset-x-0 bottom-0 px-5 pb-5 text-white">
            <h1 className="font-display text-[2.6rem] font-extrabold uppercase leading-[0.86] tracking-[-0.05em]">
              Midhula
              <span className="ml-2 align-top text-[0.65rem] font-semibold tracking-[0.28em] text-white/80">
                FARM
              </span>
            </h1>
            <p className="mt-1.5 text-[13px] leading-snug text-white/90">
              Farm-bred ornamental fish · Thrissur
            </p>
            <button
              type="button"
              onClick={() => (onShop ? onShop() : go("#shop"))}
              className="mt-3 inline-flex min-h-11 items-center rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-navy"
            >
              Shop
            </button>
          </div>
        </div>
        <PhotoStrip />
      </div>

      {/* Desktop overlay hero */}
      <div className="hidden px-8 pb-6 pt-2 md:block">
        <div
          className="relative mx-auto max-w-[1180px] overflow-hidden rounded-[36px]"
          onPointerMove={(e) => {
            if (window.matchMedia("(pointer: coarse)").matches) return;
            const r = e.currentTarget.getBoundingClientRect();
            mx.set(((e.clientX - r.left) / r.width - 0.5) * 6);
            my.set(((e.clientY - r.top) / r.height - 0.5) * -5);
          }}
        >
          <img
            src="/images/generated/hero-wander.jpg"
            alt="Shade-netted ornamental fish ponds on a green Kerala hillside above a reservoir, with a farm cottage and coconut palms"
            className="aspect-[16/8.6] w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-navy/55 via-navy/30 to-navy/50" />

          <div className="absolute inset-0 flex flex-col items-center justify-center px-8 text-center text-white">
            <motion.div
              style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
              className="relative max-w-full"
            >
              <h1 className="relative">
                <span
                  className="hero-depth-ghost font-display text-[clamp(2.4rem,11vw,7.2rem)] font-extrabold uppercase leading-[0.82] tracking-[-0.05em]"
                  aria-hidden="true"
                >
                  Midhula
                </span>
                <span className="hero-depth relative inline-block text-[clamp(2.4rem,11vw,7.2rem)]">
                  Midhula
                  <span className="absolute -right-8 top-1 font-display text-[clamp(0.7rem,1.5vw,1.05rem)] font-semibold tracking-[0.22em] text-white/90 sm:-right-12">
                    FARM
                  </span>
                </span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25, ease: EASE }}
              className="mt-4 max-w-xl text-base leading-relaxed text-white drop-shadow-md"
            >
              Farm-bred ornamental fish from Nooluvally, Thrissur — add to your bag,
              confirm live price on WhatsApp, oxygen-packed to your tank.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: EASE }}
              className="mt-7 flex flex-wrap items-center justify-center gap-3"
            >
              <Magnetic>
                <button
                  type="button"
                  onClick={() => (onShop ? onShop() : go("#shop"))}
                  className="inline-flex rounded-full bg-white px-6 py-3 text-sm font-semibold text-navy shadow-lg shadow-navy/20 transition-transform duration-300 hover:scale-[1.04] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Shop
                </button>
              </Magnetic>
              <Magnetic>
                <button
                  type="button"
                  onClick={() => go("#why")}
                  className="rounded-full border border-white/90 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-transform duration-300 hover:scale-[1.04] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Why Midhula
                </button>
              </Magnetic>
            </motion.div>
          </div>
        </div>
      </div>
      <p className="sr-only">
        {BRAND_INFO.name}. {BRAND_INFO.tagline}
      </p>
    </section>
  );
}
