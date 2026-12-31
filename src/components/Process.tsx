"use client";

import { motion } from "motion/react";
import { EASE, Reveal } from "./ui";

const STEPS = [
  {
    n: "01",
    title: "Pick your variety",
    body: "Browse the collection and add guppies, cichlids, bettas or feeds to your bag.",
  },
  {
    n: "02",
    title: "Confirm on WhatsApp",
    body: "We share live batch photos, price and the next dispatch day before you pay.",
  },
  {
    n: "03",
    title: "Oxygen-pack & enjoy",
    body: "Your box leaves Chembuchira with tracking. Float, drip-acclimate, watch them colour up.",
  },
];

export function Process({ onShop }: { onShop?: () => void }) {
  return (
    <section id="process">
      {/* Mobile — full-bleed chapter */}
      <div className="relative overflow-hidden md:hidden">
        <img
          src="/images/generated/hero-v2-farm.jpg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-navy/72" />
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.75, ease: EASE }}
          className="relative px-6 py-16 text-center text-white"
        >
          <h2 className="font-serif text-[1.95rem] leading-tight">
            Where it <em className="italic">fits</em> in
          </h2>
          <p className="mx-auto mt-4 max-w-[20rem] text-[14px] leading-relaxed text-white/85">
            Once a week, not a project. Add what you want, confirm the batch on
            WhatsApp, and we oxygen-pack from Chembuchira — consistency, not
            guesswork.
          </p>
          <ol className="mx-auto mt-8 max-w-[20rem] space-y-3 text-left text-[13px] text-white/90">
            {STEPS.map((s) => (
              <li key={s.n} className="flex gap-3">
                <span className="font-display text-xs font-bold text-[#e8e2a6]">{s.n}</span>
                <span>{s.title}</span>
              </li>
            ))}
          </ol>
          <button
            type="button"
            onClick={() => onShop?.()}
            className="mt-8 min-h-12 rounded-full bg-[#e8e2a6] px-8 py-3.5 text-[11px] font-bold uppercase tracking-[0.2em] text-navy"
          >
            Shop Midhula
          </button>
        </motion.div>
        <div className="relative h-28 overflow-hidden">
          <img
            src="/images/generated/hero-v2-guppies.jpg"
            alt=""
            className="h-full w-full object-cover object-center"
          />
        </div>
      </div>

      {/* Desktop */}
      <div className="mx-auto hidden max-w-[1180px] px-8 py-16 md:block">
        <Reveal y={24}>
          <h2 className="text-center font-display text-3xl font-extrabold tracking-tight">
            Ordering is as easy as 1-2-3.
          </h2>
        </Reveal>
        <div className="mt-10 grid grid-cols-3 gap-8">
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.08} y={20}>
              <div className="p-2 text-left">
                <div className="mb-4 grid size-12 place-items-center rounded-2xl border border-line font-display text-lg font-bold text-muted">
                  {s.n}
                </div>
                <h3 className="font-display text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
