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
    <section id="top">
      {/* Mobile — AG1-style stacked flow */}
      <div className="md:hidden">
        <div className="bg-[#c5d4dc] px-6 pb-2 pt-8 text-center">
          <p className="font-display text-[11px] font-extrabold uppercase tracking-[0.38em] text-navy">
            Midhula
          </p>
          <h1 className="mx-auto mt-6 max-w-[16rem] font-serif text-[2.15rem] leading-[1.18] text-navy">
            What Midhula brings to your <em className="italic">tank</em>.
          </h1>
          <p className="mx-auto mt-4 max-w-[19.5rem] text-[13.5px] leading-relaxed text-navy/70">
            Farm-bred ornamental fish from Nooluvally, Thrissur — one bag, live
            price on WhatsApp, oxygen-packed without the usual fuss.
          </p>
          <button
            type="button"
            onClick={() => onShop()}
            className="relative z-20 mt-6 min-h-12 translate-y-5 rounded-full bg-[#e8e2a6] px-8 py-3.5 text-[11px] font-bold uppercase tracking-[0.2em] text-navy shadow-[0_12px_30px_rgba(30,42,58,0.18)]"
          >
            Shop Midhula
          </button>
        </div>
        <div className="relative h-[min(58svh,420px)] overflow-hidden">
          <motion.img
            src="/images/generated/hero-wander.jpg"
            alt="Shade-netted ornamental fish ponds on a green Kerala hillside above a reservoir"
            className="h-full w-full object-cover object-center"
            initial={{ scale: 1.12 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.6, ease: EASE }}
          />
        </div>
      </div>

      {/* Desktop */}
      <div className="hidden px-4 pb-6 pt-2 md:block md:px-8">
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
                  onClick={() => onShop()}
                  className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-navy shadow-lg shadow-navy/20 transition-transform duration-300 hover:scale-[1.04] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Shop the collection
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
