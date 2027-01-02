"use client";

import { Reveal } from "./ui";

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

export function Process() {
  return (
    <section id="process" className="mx-auto max-w-[1180px] px-4 py-10 md:px-8 md:py-16">
      <Reveal y={24}>
        <h2 className="text-center font-display text-[1.65rem] font-extrabold tracking-tight md:text-3xl">
          Ordering is as easy as 1-2-3.
        </h2>
      </Reveal>
      <div className="mt-6 flex flex-col gap-3 md:mt-10 md:grid md:grid-cols-3 md:gap-8">
        {STEPS.map((s, i) => (
          <Reveal key={s.n} delay={i * 0.08} y={20}>
            <div className="flex gap-4 rounded-2xl bg-soft p-4 md:block md:rounded-none md:bg-transparent md:p-2 md:text-left">
              <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-surface font-display text-sm font-bold text-navy md:mb-4 md:size-12 md:rounded-2xl md:border md:border-line md:bg-transparent md:text-lg md:text-muted">
                {s.n}
              </div>
              <div>
                <h3 className="font-display text-[15px] font-bold md:text-lg">{s.title}</h3>
                <p className="mt-1 text-[13px] leading-relaxed text-muted md:mt-2 md:text-sm">{s.body}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
