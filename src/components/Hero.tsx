"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { BRAND_INFO } from "@/data/farmData";
import { useSmoothScroll } from "./SmoothScroll";
import { EASE, Magnetic } from "./ui";

export function Hero({
  onShop,
}: {
  onShop: () => void;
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
    <section id="top" className="px-3 pb-3 pt-2 md:px-8 md:pb-6">
      <div
        className="relative mx-auto min-h-[min(78svh,560px)] max-w-[1180px] overflow-hidden rounded-[22px] md:min-h-0 md:rounded-[36px]"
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
          className="absolute inset-0 h-full w-full object-cover object-center md:static md:aspect-[16/8.6] md:h-auto"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/45 to-navy/25 md:bg-gradient-to-b md:from-navy/55 md:via-navy/30 md:to-navy/50" />

        <div className="absolute inset-0 flex flex-col items-center justify-end px-5 pb-7 text-center text-white md:justify-center md:px-8 md:pb-0">
          <motion.div
            style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
            className="relative max-w-full"
          >
            <h1 className="relative">
              <span
                className="hero-depth-ghost hidden font-display text-[clamp(2.4rem,11vw,7.2rem)] font-extrabold uppercase leading-[0.82] tracking-[-0.05em] md:block"
                aria-hidden="true"
              >
                Midhula
              </span>
              <span className="hero-depth relative inline-block text-[clamp(2.6rem,16vw,7.2rem)]">
                Midhula
                <span className="absolute -right-8 top-1 hidden font-display text-[clamp(0.7rem,1.5vw,1.05rem)] font-semibold tracking-[0.22em] text-white/90 sm:-right-12 md:block">
                  FARM
                </span>
              </span>
            </h1>
          </motion.div>
          <p className="mt-1 font-display text-[11px] font-semibold uppercase tracking-[0.32em] text-white/85 md:hidden">
            Farm
          </p>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: EASE }}
            className="mt-3 max-w-[18rem] text-[13px] leading-snug text-white/95 md:mt-4 md:max-w-xl md:text-base md:leading-relaxed"
          >
            Farm-bred ornamental fish from Nooluvally, Thrissur.
            <span className="hidden md:inline">
              {" "}
              Add to your bag, confirm live price on WhatsApp, oxygen-packed to your tank.
            </span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: EASE }}
            className="mt-5 flex w-full max-w-xs flex-col gap-2.5 md:mt-7 md:max-w-none md:flex-row md:flex-wrap md:items-center md:justify-center md:gap-3"
          >
            <Magnetic className="w-full md:w-auto">
              <button
                type="button"
                onClick={() => onShop()}
                className="w-full min-h-12 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-navy shadow-lg shadow-navy/20 transition-transform duration-300 hover:scale-[1.04] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:w-auto md:py-3"
              >
                Shop the collection
              </button>
            </Magnetic>
            <Magnetic className="w-full md:w-auto">
              <button
                type="button"
                onClick={() => go("#why")}
                className="w-full min-h-12 rounded-full border border-white/90 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-transform duration-300 hover:scale-[1.04] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:w-auto md:py-3"
              >
                Why Midhula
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
