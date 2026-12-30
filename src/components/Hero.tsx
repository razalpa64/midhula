"use client";

import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";
import {
  ATLAS_CATEGORIES,
  BRAND_INFO,
  FISH_COLLECTION,
  HERO_SCENES,
  type FishCategory,
  type FishItem,
} from "@/data/farmData";
import { useSmoothScroll } from "./SmoothScroll";
import {
  EASE,
  EASE_CINEMATIC,
  IconArrowDown,
  IconBag,
  IconCheck,
  IconMail,
  IconPhone,
  IconPlus,
  IconWhatsApp,
} from "./ui";

function Line({
  children,
  started,
  delay,
}: {
  children: ReactNode;
  started: boolean;
  delay: number;
}) {
  return (
    <span className="-mb-[0.08em] block overflow-hidden pb-[0.08em]">
      <motion.span
        className="block"
        initial={{ y: "118%" }}
        animate={started ? { y: 0 } : {}}
        transition={{ duration: 1.2, delay, ease: EASE_CINEMATIC }}
      >
        {children}
      </motion.span>
    </span>
  );
}

const FEATURED = FISH_COLLECTION.filter((item) => item.featured).slice(0, 4);

export function Hero({
  started,
  quantities,
  onShop,
  onToggleSelect,
  onQuickView,
}: {
  started: boolean;
  quantities: Record<string, number>;
  onShop: (category?: FishCategory) => void;
  onToggleSelect: (fish: FishItem) => void;
  onQuickView: (fish: FishItem) => void;
}) {
  const [active, setActive] = useState(0);
  const lenis = useSmoothScroll();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(my, { stiffness: 80, damping: 18, mass: 0.6 });
  const ry = useSpring(mx, { stiffness: 80, damping: 18, mass: 0.6 });

  useEffect(() => {
    if (!started) return;
    const id = window.setInterval(
      () => setActive((i) => (i + 1) % HERO_SCENES.length),
      7000
    );
    return () => window.clearInterval(id);
  }, [started]);

  const scene = HERO_SCENES[active];

  const scrollToShop = (category?: FishCategory) => {
    onShop(category);
    const el = document.querySelector("#collection");
    if (!el) return;
    if (lenis) lenis.scrollTo(el as HTMLElement, { offset: -72, duration: 1.35 });
    else (el as HTMLElement).scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col overflow-hidden pt-24"
      onPointerMove={(e) => {
        const px = (e.clientX / window.innerWidth - 0.5) * 8;
        const py = (e.clientY / window.innerHeight - 0.5) * -6;
        mx.set(px);
        my.set(py);
      }}
    >
      {/* cinematic product backdrop — shop window, not a slogan on empty dark */}
      <div className="absolute inset-0">
        <AnimatePresence mode="sync">
          <motion.img
            key={scene.id}
            src={scene.imageSrc}
            alt=""
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.1, ease: EASE }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-abyss/80 via-abyss/70 to-abyss" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(11,13,12,0.55)_70%)]" />
      </div>

      <div className="dots-lime pointer-events-none absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_80%_70%_at_50%_40%,#000,transparent)]" />
      <div className="pointer-events-none absolute -right-[18%] top-[-20%] size-[620px] rounded-full border border-lime/20" />
      <div className="pointer-events-none absolute -right-[8%] top-[-6%] size-[420px] rounded-full border border-dashed border-lime/25 animate-spin-slower" />
      <div className="pointer-events-none absolute -left-[12%] bottom-[-22%] size-[540px] rounded-full bg-lime/10 blur-[140px]" />

      {/* Saapro-style vertical rails */}
      <button
        onClick={() => scrollToShop()}
        className="absolute left-5 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-center gap-3 xl:flex"
        aria-label="Scroll to shop"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.38em] text-fog [writing-mode:vertical-rl]">
          scroll down
        </span>
        <IconArrowDown className="size-4 animate-bounce-soft text-lime" />
        <IconArrowDown className="size-4 -mt-2 animate-bounce-soft text-lime/50" />
      </button>

      <div className="absolute right-5 top-1/2 z-20 hidden -translate-y-1/2 flex-col gap-3 xl:flex">
        {[
          { href: BRAND_INFO.defaultWhatsappUrl, label: "WhatsApp", icon: IconWhatsApp },
          { href: BRAND_INFO.primaryPhoneHref, label: "Call", icon: IconPhone },
          { href: BRAND_INFO.emailHref, label: "Email", icon: IconMail },
        ].map((item) => (
          <a
            key={item.label}
            href={item.href}
            target={item.href.startsWith("http") ? "_blank" : undefined}
            rel={item.href.startsWith("http") ? "noreferrer" : undefined}
            aria-label={item.label}
            className="grid size-11 place-items-center rounded-full border border-line text-cream/80 transition-colors hover:border-lime hover:bg-lime hover:text-abyss"
          >
            <item.icon className="size-4" />
          </a>
        ))}
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-5 pb-8 md:px-10 xl:px-20">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={started ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
          className="mb-6 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-lime"
        >
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-lime" />
          </span>
          Live ornamental shop · Thrissur, Kerala
        </motion.p>

        <motion.h1
          style={{ rotateX: rx, rotateY: ry, transformPerspective: 1200 }}
          className="max-w-[16ch] font-display text-[clamp(3.1rem,11.4vw,9.4rem)] font-black uppercase leading-[0.82] tracking-[-0.045em]"
        >
          <Line started={started} delay={0.18}>
            Farm-bred
          </Line>
          <Line started={started} delay={0.28}>
            <span className="text-outline">ornamental</span>
          </Line>
          <Line started={started} delay={0.38}>
            fish,{" "}
            <span className="font-serif italic font-normal normal-case tracking-normal text-lime">
              live.
            </span>
          </Line>
        </motion.h1>

        <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={started ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.55, ease: EASE }}
            className="max-w-xl text-base leading-relaxed text-cream/75 md:text-lg"
          >
            Shop guppies, Polar Blue cichlids, Halfmoon bettas and live Moina —
            add to your bag, confirm live price on WhatsApp, oxygen-packed to
            your tank.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={started ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.65, ease: EASE }}
            className="flex flex-wrap items-center gap-3"
          >
            <button
              onClick={() => scrollToShop()}
              data-cursor="Shop"
              className="flex items-center gap-2.5 rounded-full bg-lime px-7 py-4 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-abyss shadow-[0_18px_50px_-18px_rgba(214,255,75,0.7)] transition-transform duration-300 hover:scale-[1.03]"
            >
              <IconBag className="size-4" />
              Shop the collection
            </button>
            <a
              href={BRAND_INFO.defaultWhatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2.5 rounded-full border border-line px-7 py-4 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-cream transition-colors hover:border-lime/60 hover:text-lime"
            >
              <IconWhatsApp className="size-4" />
              Skip to WhatsApp
            </a>
          </motion.div>
        </div>

        <motion.ul
          initial={{ opacity: 0 }}
          animate={started ? { opacity: 1 } : {}}
          transition={{ duration: 0.9, delay: 0.8 }}
          className="mt-7 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[10px] uppercase tracking-[0.18em] text-fog"
        >
          <li>Price confirmed before you pay</li>
          <li className="hidden text-line sm:inline">·</li>
          <li>Oxygen-packed all-India</li>
          <li className="hidden text-line sm:inline">·</li>
          <li>91.6K farm community</li>
        </motion.ul>

        {/* Category tiles — Baymard: show the range in the first viewport */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={started ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.85, ease: EASE }}
          className="mt-10"
        >
          <div className="mb-3 flex items-center justify-between">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-fog">
              Shop by variety
            </p>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-lime">
              {scene.label}
            </p>
          </div>
          <div className="mask-fade-x -mx-5 flex gap-3 overflow-x-auto px-5 pb-2 md:mx-0 md:px-0">
            {ATLAS_CATEGORIES.map((row) => (
              <button
                key={row.category}
                onClick={() => scrollToShop(row.category)}
                data-cursor="Shop"
                className="group relative h-28 w-[9.5rem] shrink-0 overflow-hidden rounded-2xl border border-line text-left transition-colors hover:border-lime/50 sm:h-32 sm:w-40"
              >
                <img
                  src={row.previewImage}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-shape group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-abyss via-abyss/20 to-transparent" />
                <span className="absolute bottom-3 left-3 right-3 font-display text-sm font-extrabold uppercase leading-tight tracking-tight">
                  {row.headline}
                </span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Featured SKUs — one-tap add, like a storefront rail */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={started ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 1, ease: EASE }}
          className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {FEATURED.map((fish) => {
            const qty = quantities[fish.id] ?? 0;
            return (
              <div
                key={fish.id}
                className="group flex items-center gap-3 rounded-2xl border border-line bg-pond/70 p-2.5 backdrop-blur-md"
              >
                <button
                  onClick={() => onQuickView(fish)}
                  className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-moss"
                  aria-label={`View ${fish.name}`}
                >
                  <img src={fish.imageSrc} alt="" className="h-full w-full object-cover" />
                </button>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-display text-sm font-bold uppercase leading-tight tracking-tight">
                    {fish.name}
                  </p>
                  <p className="mt-0.5 truncate font-mono text-[9px] uppercase tracking-[0.14em] text-fog">
                    Live price · {fish.category}
                  </p>
                </div>
                <button
                  onClick={() => onToggleSelect(fish)}
                  aria-label={qty > 0 ? `Remove ${fish.name}` : `Add ${fish.name} to bag`}
                  className={`grid size-10 shrink-0 place-items-center rounded-full transition-colors ${
                    qty > 0
                      ? "bg-lime text-abyss"
                      : "border border-line text-cream hover:border-lime hover:text-lime"
                  }`}
                >
                  {qty > 0 ? <IconCheck className="size-4" /> : <IconPlus className="size-4" />}
                </button>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
