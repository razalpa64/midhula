"use client";

import { Reveal, SectionHeader } from "./ui";

const STEPS = [
  {
    index: "01",
    title: "Browse & shortlist",
    description:
      "Explore the collection and save your favourites to the enquiry list — mix varieties, feeds and cultures freely.",
  },
  {
    index: "02",
    title: "WhatsApp the farm",
    description:
      "Send your list to +91 81291 20437 with your city or PIN code. You chat with the farm, not a marketplace bot.",
  },
  {
    index: "03",
    title: "Confirm stock & price",
    description:
      "We share real batch photos, current availability, pricing and the upcoming dispatch day before you commit.",
  },
  {
    index: "04",
    title: "Oxygen-pack on dispatch day",
    description:
      "Each fish is bagged in oxygen, cushioned in an insulated box, and photographed for you before it leaves Nooluvally.",
  },
  {
    index: "05",
    title: "All-India courier transit",
    description:
      "Your box rides priority courier across Kerala and India, with tracking shared the moment it ships.",
  },
  {
    index: "06",
    title: "Acclimate & enjoy",
    description:
      "Float the bag, drip-acclimate slowly, and watch your new fish colour up — we stay on WhatsApp if you need us.",
  },
];

export function Process() {
  return (
    <section id="process" className="relative px-5 py-28 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1440px]">
        <SectionHeader
          index="05"
          label="How it works"
          title={
            <>
              Ponds to <span className="text-outline">your tank.</span>
            </>
          }
          description="Six unhurried steps between our ponds and your living room — most of them happen over a friendly WhatsApp chat."
          align="center"
        />

        <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((step, i) => (
            <div
              key={step.index}
              className="group relative bg-pond p-8 transition-colors duration-500 hover:bg-moss md:p-10"
            >
              <Reveal delay={i * 0.05}>
                <div className="flex items-center justify-between">
                  <span className="font-display text-4xl font-black tracking-tight text-outline transition-all duration-500 group-hover:text-lime group-hover:[-webkit-text-stroke-width:0]">
                    {step.index}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-lime/40 transition-all duration-500 group-hover:scale-150 group-hover:bg-lime" />
                </div>
                <h3 className="mt-8 font-display text-xl font-extrabold uppercase tracking-tight md:text-2xl">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-fog">{step.description}</p>
              </Reveal>
            </div>
          ))}
        </div>

        <Reveal delay={0.2}>
          <p className="mt-8 text-center font-mono text-[11px] uppercase tracking-[0.2em] text-fog">
            * Dispatch days & minimum order are confirmed per batch on WhatsApp
          </p>
        </Reveal>
      </div>
    </section>
  );
}
