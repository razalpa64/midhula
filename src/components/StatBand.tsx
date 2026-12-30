"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Counter, Reveal } from "./ui";

const BAND_STATS = [
  { value: 100, suffix: "%", label: "Farm-bred", note: "Every single batch" },
  { value: 0, suffix: "%", label: "Wild-caught", note: "Zero river or lake catch" },
  { value: 24, suffix: "×7", label: "WhatsApp support", note: "Real humans from the farm" },
  { value: 9, suffix: "", label: "Varieties", note: "From guppies to cichlids" },
];

export function StatBand() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const yBg = useTransform(scrollYProgress, [0, 1], ["-14%", "14%"]);
  const xText = useTransform(scrollYProgress, [0, 1], ["5%", "-5%"]);

  return (
    <section ref={ref} className="relative overflow-hidden py-32 md:py-44">
      <div className="absolute inset-0 bg-abyss" />
      <motion.img
        src="/images/previews/farm-sanctuary.jpg"
        alt=""
        aria-hidden="true"
        style={{ y: yBg }}
        className="absolute left-0 top-[-15%] h-[130%] w-full object-cover opacity-25"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-abyss via-abyss/60 to-abyss" />

      <div className="relative mx-auto max-w-[1440px] px-5 md:px-10">
        <motion.div style={{ x: xText }}>
          <Reveal>
            <div className="font-display text-[clamp(2.6rem,7vw,6rem)] font-black uppercase leading-[0.95] tracking-[-0.02em]">
              From our <span className="font-serif italic font-normal normal-case tracking-normal text-lime">ponds</span>
              <br />
              to your <span className="text-outline">tank.</span>
            </div>
          </Reveal>
        </motion.div>

        <div className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line lg:grid-cols-4">
          {BAND_STATS.map((stat, i) => (
            <div key={stat.label} className="bg-abyss/80 p-7 backdrop-blur md:p-9">
              <Reveal delay={i * 0.07}>
                <div className="font-display text-5xl font-black tracking-tight text-lime md:text-6xl">
                  <Counter to={stat.value} suffix={stat.suffix} />
                </div>
                <div className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-cream">
                  {stat.label}
                </div>
                <div className="mt-1.5 text-xs text-fog">{stat.note}</div>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
