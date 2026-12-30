"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Counter, EASE, Reveal } from "./ui";

const STATS = [
  { value: 729, decimals: 0, suffix: "", label: "Malayalam guides", note: "Breeding, care & live-feed tutorials" },
  { value: 91.6, decimals: 1, suffix: "K", label: "YouTube family", note: "Subscribers on @Midhula_Farm_Hut" },
  { value: 28.7, decimals: 1, suffix: "K+", label: "Instagram community", note: "Plus 28K+ on Facebook" },
  { value: 9, decimals: 0, suffix: "", label: "Signature varieties", note: "Guppies to Polar Blue cichlids" },
];

export function Manifesto() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const yBg = useTransform(scrollYProgress, [0, 1], [28, -28]);

  return (
    <section id="why" className="relative overflow-hidden px-5 py-28 md:px-10 md:py-36">
      <div ref={ref} className="mx-auto max-w-[1440px]">
        <Reveal>
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.24em]">
            <span className="text-lime">01</span>
            <span className="h-px w-10 bg-lime/50" />
            <span className="text-fog">Why it matters</span>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-14 lg:grid-cols-12 lg:gap-10">
          <motion.div style={{ y: yBg }} className="lg:col-span-7">
            <Reveal>
              <p className="font-display text-[clamp(1.7rem,3.6vw,3.1rem)] font-bold leading-[1.18] tracking-tight">
                Healthy fish are{" "}
                <span className="font-serif italic font-normal text-lime">not luck.</span> They are bred
                with patience, live-fed with care, and raised under the{" "}
                <span className="relative inline-block">
                  Kerala sun
                  <svg
                    viewBox="0 0 220 12"
                    className="absolute -bottom-2 left-0 w-full text-lime"
                    aria-hidden="true"
                  >
                    <motion.path
                      d="M3 9c40-6 140-8 214-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, ease: EASE }}
                    />
                  </svg>
                </span>
                — then shipped to your tank with oxygen and a promise.
              </p>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-8 max-w-xl text-base leading-relaxed text-fog md:text-lg">
                Every batch at Midhula Farm Hut grows up in our own shade-netted
                ponds in Nooluvally, Thrissur. No middlemen, no wild catch, no
                mystery origins — just honest ornamental livestock raised the
                way we would want it for our own aquariums.
              </p>
            </Reveal>
          </motion.div>

          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line">
              {STATS.map((stat, i) => (
                <div key={stat.label} className="bg-pond p-6 md:p-8">
                  <Reveal delay={i * 0.08}>
                    <div className="font-display text-4xl font-black tracking-tight text-lime md:text-5xl">
                      <Counter to={stat.value} decimals={stat.decimals} suffix={stat.suffix} />
                    </div>
                    <div className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-cream">
                      {stat.label}
                    </div>
                    <div className="mt-1.5 text-xs leading-relaxed text-fog">{stat.note}</div>
                  </Reveal>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
