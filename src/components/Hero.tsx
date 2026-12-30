"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";
import { BRAND_INFO, HERO_SCENES } from "@/data/farmData";
import { useSmoothScroll } from "./SmoothScroll";
import {
  EASE,
  EASE_CINEMATIC,
  IconArrowDown,
  IconFish,
  IconWhatsApp,
  Tilt,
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
    <span className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
      <motion.span
        className="block"
        initial={{ y: "115%" }}
        animate={started ? { y: 0 } : {}}
        transition={{ duration: 1.15, delay, ease: EASE_CINEMATIC }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function Hero({ started }: { started: boolean }) {
  const [active, setActive] = useState(0);
  const lenis = useSmoothScroll();

  useEffect(() => {
    if (!started) return;
    const id = window.setInterval(
      () => setActive((i) => (i + 1) % HERO_SCENES.length),
      6000
    );
    return () => window.clearInterval(id);
  }, [started]);

  const scene = HERO_SCENES[active];

  const scrollToContent = () => {
    const el = document.querySelector("#why");
    if (!el) return;
    if (lenis) lenis.scrollTo(el as HTMLElement, { duration: 1.4 });
    else (el as HTMLElement).scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden px-5 pb-20 pt-28 md:px-10 md:pt-32"
    >
      {/* backdrop layers */}
      <div className="dots-grid absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,#000,transparent)]" />
      <div className="absolute -top-40 right-[-12%] size-[560px] rounded-full bg-lime/10 blur-[140px]" />
      <div className="absolute bottom-[-30%] left-[-10%] size-[520px] rounded-full bg-lagoon/10 blur-[160px]" />
      <div className="pointer-events-none absolute -bottom-10 left-0 select-none font-display text-[21vw] font-black uppercase leading-none tracking-tight text-outline opacity-[0.05]">
        Midhula
      </div>
      <div className="absolute left-6 top-1/2 hidden -translate-y-1/2 font-mono text-[10px] uppercase tracking-[0.34em] text-fog/50 [writing-mode:vertical-rl] xl:block">
        10.52° N — 76.21° E · Nooluvally, Thrissur
      </div>

      <div className="relative mx-auto grid w-full max-w-[1440px] items-center gap-14 lg:grid-cols-12 lg:gap-8">
        {/* copy */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={started ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.05, ease: EASE }}
            className="mb-8 inline-flex items-center gap-3 rounded-full border border-line bg-pond/60 px-4 py-2 backdrop-blur"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-lime" />
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-fog">
              Ornamental fish farm — Thrissur, Kerala
            </span>
          </motion.div>

          <h1 className="font-display text-[clamp(2.9rem,8vw,7rem)] font-black uppercase leading-[0.92] tracking-[-0.03em]">
            <Line started={started} delay={0.2}>
              The <span className="font-serif italic font-normal normal-case tracking-normal text-lime">colourful</span>
            </Line>
            <Line started={started} delay={0.3}>
              world of
            </Line>
            <Line started={started} delay={0.4}>
              ornamental <span className="text-outline">fish</span>
            </Line>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={started ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.6, ease: EASE }}
            className="mt-8 max-w-xl text-base leading-relaxed text-fog md:text-lg"
          >
            Fancy guppies, Polar Blue cichlids, Halfmoon bettas, glowing zebra
            danios and live Moina cultures — bred in our Nooluvally ponds,
            raised on live feed, and shipped to your tank with oxygen and a
            promise.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={started ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.72, ease: EASE }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href={BRAND_INFO.defaultWhatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-3 rounded-full bg-lime px-7 py-4 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-abyss transition-all duration-300 hover:bg-lime-deep hover:shadow-[0_16px_50px_-12px_rgba(208,255,113,0.5)]"
            >
              <IconWhatsApp className="size-4 transition-transform duration-300 group-hover:-rotate-12" />
              Enquire on WhatsApp
            </a>
            <button
              onClick={scrollToContent}
              className="group flex items-center gap-3 rounded-full border border-line px-7 py-4 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-cream transition-colors duration-300 hover:border-lime/60 hover:text-lime"
            >
              Dive deeper
              <IconArrowDown className="size-4 transition-transform duration-300 group-hover:translate-y-1" />
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={started ? { opacity: 1 } : {}}
            transition={{ duration: 1, delay: 0.9 }}
            className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 font-mono text-[11px] uppercase tracking-[0.18em] text-fog"
          >
            <span>
              <b className="font-display text-sm font-extrabold text-cream">91.6K</b>{" "}
              YouTube family
            </span>
            <span className="hidden h-3 w-px bg-line sm:block" />
            <span>
              <b className="font-display text-sm font-extrabold text-cream">729</b>{" "}
              Malayalam guides
            </span>
            <span className="hidden h-3 w-px bg-line sm:block" />
            <span>
              <b className="font-display text-sm font-extrabold text-lime">9</b>{" "}
              signature varieties
            </span>
          </motion.div>
        </div>

        {/* visual */}
        <div className="lg:col-span-5">
          <motion.div
            initial={{ opacity: 0, y: 60, scale: 0.94 }}
            animate={started ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: 1.1, delay: 0.5, ease: EASE }}
            className="relative mx-auto max-w-[440px]"
          >
            <div className="absolute -inset-12 rounded-full bg-lime/10 blur-[90px]" aria-hidden="true" />
            <div
              className="absolute -right-16 -top-16 size-44 rounded-full border border-dashed border-lime/25 animate-spin-slower"
              aria-hidden="true"
            />

            <Tilt max={9} className="relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-line bg-moss shadow-[0_50px_140px_-40px_rgba(0,0,0,0.9)]">
                <AnimatePresence mode="sync">
                  <motion.img
                    key={scene.id}
                    src={scene.imageSrc}
                    alt={scene.imageAlt}
                    initial={{ opacity: 0, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.85, ease: EASE }}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-abyss/90 via-transparent to-abyss/20" />

                <div className="absolute left-5 top-5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-cream/80">
                  <span className="size-1.5 rounded-full bg-lime" />
                  {String(active + 1).padStart(2, "0")} / {String(HERO_SCENES.length).padStart(2, "0")}
                </div>

                <div className="absolute inset-x-0 bottom-0 p-6">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={scene.id}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.45, ease: EASE }}
                    >
                      <div className="font-display text-2xl font-extrabold uppercase leading-none tracking-tight">
                        {scene.label}
                      </div>
                      <p className="mt-2 text-sm text-cream/70">{scene.caption}</p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </Tilt>

            {/* floating chips */}
            <div className="absolute -left-8 top-14 hidden animate-float md:block">
              <div className="glass rounded-2xl border border-line px-4 py-3">
                <div className="font-display text-lg font-extrabold leading-none text-lime">91.6K</div>
                <div className="mt-1 font-mono text-[9px] uppercase tracking-[0.18em] text-fog">
                  YouTube family
                </div>
              </div>
            </div>
            <div className="absolute -right-6 bottom-24 hidden animate-float-late md:block">
              <div className="glass rounded-2xl border border-line px-4 py-3">
                <div className="font-display text-lg font-extrabold leading-none text-cream">100%</div>
                <div className="mt-1 font-mono text-[9px] uppercase tracking-[0.18em] text-fog">
                  Farm-bred
                </div>
              </div>
            </div>

            {/* rotating badge */}
            <div className="absolute -bottom-8 -right-8 grid size-28 place-items-center">
              <svg viewBox="0 0 100 100" className="absolute inset-0 size-full animate-spin-slower">
                <defs>
                  <path
                    id="heroCircle"
                    d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0"
                  />
                </defs>
                <text className="fill-fog font-mono text-[8px] uppercase tracking-[0.24em]">
                  <textPath href="#heroCircle">
                    Midhula Farm Hut · Ornamental Fish · Thrissur ·
                  </textPath>
                </text>
              </svg>
              <div className="relative z-10 grid size-11 place-items-center rounded-full bg-lime text-abyss">
                <IconFish className="size-5" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* scene switcher */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={started ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9, delay: 1, ease: EASE }}
        className="relative mx-auto mt-16 w-full max-w-[1440px]"
      >
        <div className="flex flex-wrap items-center gap-2">
          {HERO_SCENES.map((s, i) => (
            <button
              key={s.id}
              onClick={() => setActive(i)}
              className={`relative overflow-hidden rounded-full border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors duration-300 ${
                i === active
                  ? "border-lime bg-lime text-abyss"
                  : "border-line text-fog hover:border-lime/50 hover:text-cream"
              }`}
            >
              <span className="mr-2 opacity-60">0{i + 1}</span>
              {s.label}
              {i === active ? (
                <motion.span
                  key={`bar-${active}-${started}`}
                  className="absolute bottom-0 left-0 h-[2px] w-full bg-abyss/60"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 6, ease: "linear" }}
                  style={{ originX: 0 }}
                />
              ) : null}
            </button>
          ))}
        </div>
      </motion.div>

      {/* scroll cue */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={started ? { opacity: 1 } : {}}
        transition={{ delay: 1.4, duration: 1 }}
        onClick={scrollToContent}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
        aria-label="Scroll to content"
      >
        <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-fog">Scroll</span>
        <IconArrowDown className="size-4 animate-bounce-soft text-lime" />
      </motion.button>
    </section>
  );
}
