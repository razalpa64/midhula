"use client";

import { SectionHead } from "./SectionHead";
import { motion } from "motion/react";
import { EASE } from "./ui";

const STEPS = [
  {
    n: "01",
    title: "Pick from the shop",
    body: "120 listed varieties: fish, plants, shrimp and feeds from the Nooluvally ponds.",
  },
  {
    n: "02",
    title: "Confirm on WhatsApp",
    body: "Send your bag. We share live batch photos, the price and the next dispatch day before you pay.",
  },
  {
    n: "03",
    title: "Oxygen-packed to you",
    body: "The box leaves Chembuchira sealed. Float, drip-acclimate, then watch them colour up.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="px-3 py-6 md:px-8 md:py-16">
      <div className="mx-auto max-w-[1180px]">
        <SectionHead
          eyebrow="How it works"
          title="Bag it. We confirm. Then it ships."
          note="No payment on this site. Your bag goes to WhatsApp, and the batch and price are confirmed there."
        />

        <ol className="no-scrollbar mt-5 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 md:mt-10 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible">
          {STEPS.map((s, i) => (
            <motion.li
              key={s.n}
              initial={{ opacity: 0, y: 6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -6% 0px" }}
              transition={{ duration: 0.45, delay: i * 0.05, ease: EASE }}
              className="group relative w-[80%] shrink-0 snap-start rounded-2xl border border-line bg-surface p-4 md:w-auto md:rounded-3xl md:p-7 md:transition-shadow md:duration-500 md:hover:shadow-lg md:hover:shadow-navy/5"
            >
              <span
                aria-hidden="true"
                className="font-display text-[2.6rem] font-black leading-none text-navy/15 md:text-7xl"
              >
                {s.n}
              </span>
              <h3 className="mt-3 font-display text-[1.05rem] font-bold leading-snug md:mt-6 md:text-xl">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.body}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
