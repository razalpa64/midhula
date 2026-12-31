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
    <section id="process" className="mx-auto max-w-[1180px] px-5 py-16 md:px-8">
      <Reveal>
        <h2 className="text-center font-display text-2xl font-extrabold tracking-tight md:text-3xl">
          Ordering is as easy as 1-2-3.
        </h2>
      </Reveal>
      <div className="mt-10 grid gap-8 md:grid-cols-3">
        {STEPS.map((s, i) => (
          <Reveal key={s.n} delay={i * 0.08}>
            <div className="rounded-3xl border border-transparent p-2 text-center transition-transform duration-500 hover:-translate-y-1 md:text-left">
              <div className="mx-auto mb-4 grid size-12 place-items-center rounded-2xl border border-line font-display text-lg font-bold text-muted transition-colors duration-300 hover:border-navy hover:text-navy md:mx-0">
                {s.n}
              </div>
              <h3 className="font-display text-lg font-bold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
