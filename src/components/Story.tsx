"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { BRAND_INFO } from "@/data/farmData";
import { IconArrowUpRight, Reveal } from "./ui";

const FRAMES = [
  { src: "/images/previews/farm-sanctuary.jpg", alt: "Midhula Farm Hut outdoor Kerala breeding ponds", range: [30, -30] },
  { src: "/images/generated/hero-studio-farm.jpg", alt: "Shade-netted breeding ponds framed by coconut palms", range: [60, -60] },
  { src: "/images/previews/oxygen-packing.jpg", alt: "Oxygen-sealed live fish transport bags in an insulated box", range: [20, -20] },
];

export function Story() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const yTransforms: MotionValue<number>[] = [
    useTransform(scrollYProgress, [0, 1], [FRAMES[0].range[0], FRAMES[0].range[1]]),
    useTransform(scrollYProgress, [0, 1], [FRAMES[1].range[0], FRAMES[1].range[1]]),
    useTransform(scrollYProgress, [0, 1], [FRAMES[2].range[0], FRAMES[2].range[1]]),
  ];

  return (
    <section id="story" ref={ref} className="relative overflow-hidden px-5 py-28 md:px-10 md:py-36">
      <div className="dots-lime absolute inset-0 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_45%,#000,transparent)]" />
      <div className="relative mx-auto max-w-[1440px]">
        <div className="mx-auto max-w-4xl text-center">
          <Reveal>
            <div className="flex items-center justify-center gap-3 font-mono text-[11px] uppercase tracking-[0.24em]">
              <span className="text-lime">09</span>
              <span className="h-px w-10 bg-lime/50" />
              <span className="text-fog">Our story</span>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <blockquote className="mt-10 font-serif text-[clamp(1.6rem,3.4vw,3rem)] italic leading-[1.25] tracking-tight text-cream">
              <span className="text-lime">“</span>
              {BRAND_INFO.storyQuote}
              <span className="text-lime">”</span>
            </blockquote>
          </Reveal>
          <Reveal delay={0.18}>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-fog">
                — The founder, Midhula Farm Hut
              </span>
              <a
                href={BRAND_INFO.founderInstagramUrl}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.22em] text-lime"
              >
                @{BRAND_INFO.founderHandle.replace("@", "")}
                <IconArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
          </Reveal>
        </div>

        <div className="mt-20 grid gap-6 md:grid-cols-3">
          {FRAMES.map((frame, i) => (
            <div key={frame.src} className={i === 1 ? "md:mt-16" : ""}>
              <Reveal delay={i * 0.08}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-line bg-moss">
                  <motion.img
                    src={frame.src}
                    alt={frame.alt}
                    loading="lazy"
                    style={{ y: yTransforms[i] }}
                    className="absolute -top-[15%] left-0 h-[130%] w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-abyss/50 to-transparent" />
                </div>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
