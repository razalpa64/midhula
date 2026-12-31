"use client";

import { Reveal } from "./ui";

const STEPS = [
  {
    title: "Pick",
    sub: "your variety",
    body: "Browse the collection and add guppies, cichlids, bettas or feeds to your bag.",
  },
  {
    title: "Confirm",
    sub: "on WhatsApp",
    body: "We share live batch photos, price and the next dispatch day before you pay.",
  },
  {
    title: "Oxygen-pack",
    sub: "& enjoy",
    body: "Your box leaves Chembuchira with tracking. Float, drip-acclimate, watch them colour up.",
  },
];

export function Process() {
  return (
    <section id="process" className="px-5 py-14 md:px-12 md:py-24">
      <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-muted">
        How it works
      </p>
      <Reveal y={20}>
        <h2 className="mt-4 font-serif text-[clamp(2.2rem,6vw,4.4rem)] leading-[0.95]">
          This is our thing
        </h2>
      </Reveal>
      <div className="mt-10 divide-y divide-line border-y border-line">
        {STEPS.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.06} y={18}>
            <div className="grid gap-3 py-8 md:grid-cols-12 md:items-baseline md:gap-8 md:py-10">
              <h3 className="font-serif text-[clamp(1.7rem,3.5vw,2.6rem)] leading-tight md:col-span-5">
                {s.title}
                <span className="italic text-muted"> {s.sub}</span>
              </h3>
              <p className="text-[15px] leading-relaxed text-muted md:col-span-7 md:text-base">
                {s.body}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
