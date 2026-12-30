"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { IconPlus, Reveal, SectionHeader } from "./ui";

interface Block {
  index: string;
  title: string;
  bullets: string[];
  image: string;
  alt: string;
  chip: string;
}

const BLOCKS: Block[] = [
  {
    index: "001",
    title: "Farm-bred, never wild-caught",
    bullets: [
      "Raised in our own shade-netted ponds in Nooluvally, Thrissur",
      "Fully acclimatised to Indian water and weather",
      "Quarantined batches — no mystery origins, no middlemen",
      "Hardier, longer-lived stock than imported fish",
    ],
    image: "/images/generated/hero-studio-farm.jpg",
    alt: "Shade-netted ornamental fish breeding ponds at Midhula Farm Hut at dawn",
    chip: "Nooluvally, Thrissur",
  },
  {
    index: "002",
    title: "Live-feed cultures, grown on site",
    bullets: [
      "Live Moina cultured with our papaya-leaf method",
      "Peqon Artemia hatching for vivid colour and growth",
      "Fry raised on live food from day one",
      "Starter cultures shipped with simple instructions",
    ],
    image: "/images/previews/live-food.jpg",
    alt: "Live Moina culture jars and papaya leaves used for natural fish feed",
    chip: "Guppy fry fuel",
  },
  {
    index: "003",
    title: "All-India oxygen dispatch",
    bullets: [
      "Oxygen-sealed bags cushioned in insulated boxes",
      "Courier across Kerala and all of India",
      "Real batch photos and prices before you pay",
      "Direct WhatsApp support from the farm itself",
    ],
    image: "/images/previews/oxygen-packing.jpg",
    alt: "Oxygen-sealed live ornamental fish transport bags inside an insulated dispatch box",
    chip: "Kerala → All India",
  },
];

function Row({ block, reverse }: { block: Block; reverse: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-9%", "9%"]);

  return (
    <div
      ref={ref}
      className="grid items-center gap-10 border-t border-line py-16 md:py-20 lg:grid-cols-12 lg:gap-14"
    >
      <div className={`lg:col-span-6 ${reverse ? "lg:order-2" : ""}`}>
        <Reveal>
          <div className="font-display text-6xl font-black leading-none text-outline md:text-7xl">
            {block.index}
          </div>
          <h3 className="mt-6 font-display text-3xl font-extrabold uppercase leading-[1.02] tracking-tight md:text-5xl">
            {block.title}
          </h3>
        </Reveal>
        <ul className="mt-8 space-y-4">
          {block.bullets.map((bullet, i) => (
            <Reveal key={bullet} delay={0.06 * i} y={18}>
              <li className="flex items-start gap-3 text-sm leading-relaxed text-fog md:text-base">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-lime/15 text-lime">
                  <IconPlus className="size-3" />
                </span>
                {bullet}
              </li>
            </Reveal>
          ))}
        </ul>
      </div>

      <div className={`lg:col-span-6 ${reverse ? "lg:order-1" : ""}`}>
        <Reveal>
          <div className="group relative aspect-[4/3] overflow-hidden rounded-3xl border border-line bg-moss">
            <motion.img
              src={block.image}
              alt={block.alt}
              loading="lazy"
              style={{ y }}
              className="absolute -top-[10%] left-0 h-[120%] w-full object-cover transition-transform duration-700 ease-shape group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-abyss/60 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 rounded-full border border-cream/20 bg-abyss/60 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-cream backdrop-blur">
              {block.chip}
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

export function WhyMidhula() {
  return (
    <section className="relative px-5 py-28 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1440px]">
        <SectionHeader
          index="04"
          label="Why Midhula"
          title={
            <>
              Bred at home.
              <br />
              Shipped <span className="font-serif italic font-normal normal-case tracking-normal text-lime">with care.</span>
            </>
          }
          description="Three reasons a Midhula fish settles into your tank faster, colours up quicker, and outlives anything pulled from a river or passed through five traders."
        />
        <div className="mt-16">
          {BLOCKS.map((block, i) => (
            <Row key={block.index} block={block} reverse={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
