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
    <section id="how" className="px-3 py-4 md:px-8 md:py-12">
      <div className="mx-auto max-w-[1180px] rounded-[22px] bg-soft px-3 py-5 md:rounded-[32px] md:px-10 md:py-10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">How it works</p>
        <h2 className="mt-1 font-display text-[1.25rem] font-extrabold tracking-tight md:text-3xl">
          Bag it. We confirm. Then it ships.
        </h2>
        <div className="mt-4 grid grid-cols-3 gap-2 md:mt-8 md:gap-8">
          {STEPS.map((s) => (
            <div key={s.n} className="rounded-2xl bg-white p-2.5 text-center md:bg-transparent md:p-0 md:text-left">
              <p className="mx-auto grid w-fit place-items-center rounded-full bg-pistachio px-2 font-display text-xs font-bold text-ink md:mx-0 md:px-2.5 md:text-lg">{s.n}</p>
              <h3 className="mt-1 font-display text-[11px] font-bold leading-snug md:mt-2 md:text-lg">{s.title}</h3>
              <p className="mt-1 hidden text-sm leading-relaxed text-muted md:block">{s.body}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-center text-[11px] leading-relaxed text-muted md:hidden">
          Opening chat is not a confirmed order.
        </p>
      </div>
    </section>
  );
}
