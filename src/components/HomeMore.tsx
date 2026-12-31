"use client";

const STEPS = [
  { n: "1", t: "Add to bag" },
  { n: "2", t: "Confirm on WhatsApp" },
  { n: "3", t: "Oxygen pack ships" },
];

const LINKS = [
  { href: "/about", label: "About" },
  { href: "/reviews", label: "Reviews" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export function HomeMore() {
  return (
    <section className="px-3 pb-4 pt-2 md:hidden" aria-label="After the shop">
      <div className="mx-auto max-w-[1180px] rounded-[22px] bg-soft px-4 py-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">How it works</p>
        <ol className="mt-3 space-y-2">
          {STEPS.map((s) => (
            <li key={s.n} className="flex items-center gap-3 text-[14px] font-semibold">
              <span className="grid size-7 place-items-center rounded-full bg-navy text-[11px] font-bold text-white">
                {s.n}
              </span>
              {s.t}
            </li>
          ))}
        </ol>
        <p className="mt-3 text-[12px] leading-relaxed text-muted">
          Opening WhatsApp is not a confirmed order. Live batch and dispatch are agreed in chat before you pay.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full border border-line bg-white px-3.5 py-2 text-[12px] font-semibold text-navy"
            >
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
