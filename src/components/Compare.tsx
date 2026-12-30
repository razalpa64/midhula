"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { IconFish, Reveal, SectionHeader } from "./ui";

type Row = [string, string, string, string];

interface CompareTab {
  id: string;
  label: string;
  headline: string;
  rows: Row[];
}

const TABS: CompareTab[] = [
  {
    id: "livestock",
    label: "Live ornamental stock",
    headline: "The fish themselves — how a Midhula fish compares to the usual trade.",
    rows: [
      ["Source", "Our ponds in Nooluvally, Thrissur", "Unknown wholesalers & traders", "River / lake catch"],
      ["Acclimatisation", "Born for Indian water & weather", "Stress-heavy climate shift", "Often poor"],
      ["Health & quarantine", "Quarantined batches, live-fed", "Mixed sources, mixed health", "Parasite risk"],
      ["Colour & finnage", "Selectively bred signature strains", "Variable, often over-coloured", "Unpredictable"],
      ["Guidance", "Direct WhatsApp mentor from the farm", "None after payment", "None"],
      ["Survival rate", "High — DOA terms on WhatsApp", "Variable", "Frequently low"],
    ],
  },
  {
    id: "feeds",
    label: "Live feeds & fry food",
    headline: "The food that builds colour — how our live cultures compare.",
    rows: [
      ["Freshness", "Harvested on dispatch day", "Shelf-age unknown", "—"],
      ["Method", "Papaya-leaf Moina culture", "Undisclosed", "—"],
      ["Fry results", "Fast growth, vivid colour", "Variable", "—"],
      ["Support", "Hatching & culture guide included", "None", "—"],
      ["Availability", "Every week at the farm", "Seasonal", "—"],
    ],
  },
];

export function Compare() {
  const [active, setActive] = useState(0);
  const tab = TABS[active];

  return (
    <section id="compare" className="relative px-5 py-28 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1440px]">
        <SectionHeader
          index="07"
          label="The Midhula standard"
          title={
            <>
              Compare the <span className="text-outline">difference.</span>
            </>
          }
          description="We put our own column first — not because it is biggest, but because it is the one we are answerable for."
        />

        <Reveal delay={0.15}>
          <div className="mt-12 flex flex-wrap gap-2">
            {TABS.map((t, i) => (
              <button
                key={t.id}
                onClick={() => setActive(i)}
                className={`rounded-full border px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] transition-all duration-300 ${
                  i === active
                    ? "border-lime bg-lime font-semibold text-abyss"
                    : "border-line text-fog hover:border-lime/50 hover:text-cream"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-8 overflow-x-auto rounded-3xl border border-line">
          <AnimatePresence mode="wait">
            <motion.div
              key={tab.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="min-w-[760px]"
            >
              <div className="border-b border-line bg-pond px-6 py-4">
                <p className="text-sm font-medium text-fog">{tab.headline}</p>
              </div>

              <div className="grid grid-cols-[1fr_1.5fr_1.2fr_1fr] border-b border-line bg-moss/60">
                <div className="px-5 py-4 font-mono text-[10px] uppercase tracking-[0.2em] text-fog">
                  Criteria
                </div>
                <div className="flex items-center gap-2.5 border-x border-lime/25 bg-lime/10 px-5 py-4">
                  <span className="grid size-6 place-items-center rounded-full bg-lime text-abyss">
                    <IconFish className="size-3" />
                  </span>
                  <span className="font-display text-sm font-extrabold uppercase tracking-tight text-lime">
                    Midhula
                  </span>
                </div>
                <div className="px-5 py-4 font-mono text-[10px] uppercase tracking-[0.2em] text-fog">
                  Imported / unknown
                </div>
                <div className="px-5 py-4 font-mono text-[10px] uppercase tracking-[0.2em] text-fog">
                  Wild-caught
                </div>
              </div>

              {tab.rows.map((row, i) => (
                <div
                  key={row[0]}
                  className={`grid grid-cols-[1fr_1.5fr_1.2fr_1fr] transition-colors duration-300 hover:bg-white/[0.03] ${
                    i < tab.rows.length - 1 ? "border-b border-line" : ""
                  }`}
                >
                  <div className="px-5 py-4 font-mono text-[10px] uppercase tracking-[0.16em] text-fog">
                    {row[0]}
                  </div>
                  <div className="border-x border-lime/25 bg-lime/10 px-5 py-4 text-sm font-medium text-cream">
                    {row[1]}
                  </div>
                  <div className="px-5 py-4 text-sm text-fog">{row[2]}</div>
                  <div className="px-5 py-4 text-sm text-fog">{row[3]}</div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        <Reveal delay={0.1}>
          <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-fog">
            * Reflects typical trade conditions — exact terms confirmed per batch on WhatsApp
          </p>
        </Reveal>
      </div>
    </section>
  );
}
