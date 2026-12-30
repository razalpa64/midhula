"use client";

import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import { Reveal, SectionHeader } from "./ui";

const FRAMES = [
  { src: "/images/generated/hero-studio-farm.jpg", caption: "Shade-netted breeding ponds at dawn", span: "aspect-[4/5]", offset: "lg:mt-0" },
  { src: "/images/previews/guppies.jpg", caption: "Fancy guppy colonies", span: "aspect-[16/10]", offset: "lg:mt-24" },
  { src: "/images/previews/live-food.jpg", caption: "The Moina culture room", span: "aspect-[4/5]", offset: "lg:mt-10" },
  { src: "/images/previews/oxygen-packing.jpg", caption: "Oxygen-sealed dispatch bags", span: "aspect-[16/10]", offset: "lg:mt-32" },
  { src: "/images/generated/hero-betta-16x9.jpg", caption: "Halfmoon betta portraits", span: "aspect-[4/5]", offset: "lg:mt-16" },
  { src: "/images/previews/farm-sanctuary.jpg", caption: "The farm sanctuary, Nooluvally", span: "aspect-[16/10]", offset: "lg:mt-28" },
];

export function FarmGallery() {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, [0, 1], ["1%", "-62%"]);
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.4 });

  return (
    <section id="farm" ref={targetRef} className="relative h-[320vh]">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div className="dots-grid absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_50%,#000,transparent)]" />
        <div className="absolute left-[-8%] top-[-20%] size-[480px] rounded-full bg-lagoon/10 blur-[140px]" />

        <div className="relative mx-auto w-full max-w-[1440px] px-5 md:px-10">
          <SectionHeader
            index="04"
            label="Inside the farm"
            title={
              <>
                A living <span className="font-serif italic font-normal normal-case tracking-normal text-lime">pondscape.</span>
              </>
            }
            description="Scroll on — the farm slides sideways while the page moves down."
          />
        </div>

        <motion.div style={{ x }} className="relative mt-14 flex w-max gap-6 pl-5 pr-[12vw] md:pl-10">
          {FRAMES.map((frame, i) => (
            <div
              key={frame.src}
              className={`w-[80vw] shrink-0 sm:w-[48vw] lg:w-[36vw] ${frame.offset}`}
            >
              <div className={`group relative overflow-hidden rounded-3xl border border-line bg-moss ${frame.span}`}>
                <img
                  src={frame.src}
                  alt={frame.caption}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-shape group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-abyss/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-cream/85">
                  <span className="text-lime">{String(i + 1).padStart(2, "0")}</span>
                  {frame.caption}
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        <div className="relative mx-auto mt-14 flex w-full max-w-[1440px] items-center gap-4 px-5 md:px-10">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-fog">
            Drag the scroll
          </span>
          <div className="relative h-px flex-1 overflow-hidden bg-line">
            <motion.div
              className="absolute inset-y-0 left-0 w-full origin-left bg-lime"
              style={{ scaleX: progress }}
            />
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-fog">
            01 — 06
          </span>
        </div>
      </div>
    </section>
  );
}
