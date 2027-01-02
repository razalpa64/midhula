"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Reveal, SectionHeader } from "./ui";

interface Audience {
  index: string;
  title: string;
  description: string;
  bullets: string[];
  image: string;
  alt: string;
}

const AUDIENCES: Audience[] = [
  {
    index: "001",
    title: "Home aquarists",
    description:
      "Peaceful community fish that genuinely thrive in Indian tap-water conditions — no precious blackwater setups, no constant parameter chasing.",
    bullets: ["Beginner-friendly livebearers", "Colour that pops under room light", "Steady batches all year round"],
    image: "/images/previews/guppies.jpg",
    alt: "Colourful fancy guppies swimming in a planted home aquarium",
  },
  {
    index: "002",
    title: "Pet & aquarium stores",
    description:
      "Uniform, healthy batches with farm-direct pricing and scheduled dispatch — so your shop tanks never sit empty waiting on a trader.",
    bullets: ["Consistent batch sizes", "Scheduled weekly dispatch", "Farm-direct wholesale pricing"],
    image: "/images/previews/cichlids.jpg",
    alt: "Polar Blue Parrot cichlids and colourful dwarf cichlids",
  },
  {
    index: "003",
    title: "New hobbyists",
    description:
      "Hardy first fish plus honest guidance for every mistake you are about to make — we made them all ourselves, in Malayalam.",
    bullets: ["Starter species that forgive errors", "Malayalam setup & care guides", "WhatsApp mentoring from the farm"],
    image: "/images/previews/platies.jpg",
    alt: "Vibrant red platies near green aquatic foliage",
  },
  {
    index: "004",
    title: "Breeders & hatcheries",
    description:
      "Live Moina and Artemia starter cultures raised with our papaya-leaf method — the same live feed that powers our own fry rooms.",
    bullets: ["Live Moina starter cultures", "Peqon Artemia hatching supplies", "Fry-conditioning flake programs"],
    image: "/images/previews/live-food.jpg",
    alt: "Live food culture jars alongside papaya leaves for Moina culture",
  },
  {
    index: "005",
    title: "Malayalam fish-keeping learners",
    description:
      "729 guides on breeding, care and live feeds — the largest Malayalam ornamental-fish library we know, free forever on YouTube.",
    bullets: ["235K+ view breeding tutorials", "Farm walkthroughs & tank builds", "Care series for every variety"],
    image: "/images/generated/hero-studio-farm.jpg",
    alt: "Architectural dawn view of shade-netted fish breeding ponds framed by Kerala coconut palms",
  },
];

export function Audience() {
  const [active, setActive] = useState(0);
  const current = AUDIENCES[active];

  return (
    <section id="audience" className="relative overflow-hidden px-5 py-28 md:px-10 md:py-36">
      <div className="absolute right-[-10%] top-[-10%] size-[480px] rounded-full bg-lime/8 blur-[140px]" />
      <div className="mx-auto max-w-[1440px]">
        <SectionHeader
          index="06"
          label="Who it's for"
          title={
            <>
              One farm,
              <br />
              many <span className="font-serif italic font-normal normal-case tracking-normal text-lime">aquariums.</span>
            </>
          }
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="flex flex-col">
              {AUDIENCES.map((audience, i) => (
                <button
                  key={audience.index}
                  onClick={() => setActive(i)}
                  className={`group flex items-baseline gap-4 border-t border-line py-5 text-left transition-all duration-300 last:border-b ${
                    i === active ? "translate-x-2 text-lime" : "text-fog hover:text-cream"
                  }`}
                >
                  <span className="font-mono text-[10px] tracking-[0.2em] opacity-70">
                    {audience.index}
                  </span>
                  <span className="font-display text-2xl font-extrabold uppercase tracking-tight md:text-3xl">
                    {audience.title}
                  </span>
                  <span
                    className={`ml-auto h-1.5 w-1.5 shrink-0 rounded-full transition-all duration-300 ${
                      i === active ? "bg-lime" : "bg-line group-hover:bg-fog"
                    }`}
                  />
                </button>
              ))}
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.index}
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-line bg-moss">
                  <img
                    src={current.image}
                    alt={current.alt}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-scrim/70 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 rounded-full border border-cream/20 bg-scrim/60 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-cream backdrop-blur">
                    {current.index} — {current.title}
                  </div>
                </div>
                <p className="mt-7 max-w-2xl text-base leading-relaxed text-fog md:text-lg">
                  {current.description}
                </p>
                <ul className="mt-6 flex flex-wrap gap-2.5">
                  {current.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="rounded-full border border-line bg-pond px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-cream/90"
                    >
                      {bullet}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
