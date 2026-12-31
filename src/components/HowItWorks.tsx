"use client";

const STEPS = [
  {
    n: "01",
    title: "Pick from the shop",
    body: "120 listed varieties — fish, plants, shrimp and feeds from the Nooluvally ponds.",
  },
  {
    n: "02",
    title: "Confirm on WhatsApp",
    body: "Send the bag. We share live batch photos, price and the next dispatch day before you pay.",
  },
  {
    n: "03",
    title: "Oxygen-packed to you",
    body: "The box leaves Chembuchira sealed. Float, drip-acclimate, watch them colour up.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="px-3 py-5 md:px-8 md:py-12">
      <div className="mx-auto max-w-[1180px] rounded-[24px] bg-soft px-4 py-7 md:rounded-[32px] md:px-10 md:py-10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">
          How it works
        </p>
        <h2 className="mt-1 font-display text-[1.5rem] font-extrabold tracking-tight md:text-3xl">
          Bag it. We confirm. Then it ships.
        </h2>
        <div className="mt-6 grid gap-3 md:mt-8 md:grid-cols-3 md:gap-8">
          {STEPS.map((s) => (
            <div key={s.n} className="flex gap-3 rounded-2xl bg-white p-4 md:block md:p-0 md:bg-transparent">
              <p className="font-display text-sm font-bold text-navy md:text-lg">{s.n}</p>
              <div>
                <h3 className="font-display text-[15px] font-bold md:mt-2 md:text-lg">{s.title}</h3>
                <p className="mt-1 text-[13px] leading-relaxed text-muted md:text-sm">{s.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
