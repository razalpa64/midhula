"use client";

import { BRAND_INFO } from "@/data/farmData";
import { Reveal } from "./ui";

const FEATURES = [
  {
    title: "Farm-bred stock",
    body: "Raised in our own Nooluvally ponds — acclimatised to Indian water, not wild-caught or trader-passed.",
    icon: (
      <svg viewBox="0 0 32 32" className="size-7" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M6 22V10l10-6 10 6v12l-10 6-10-6Z" />
        <path d="M16 16v12M6 10l10 6 10-6" />
      </svg>
    ),
  },
  {
    title: "One WhatsApp checkout",
    body: "Add varieties to your bag, send the list, and confirm live price and dispatch before you pay.",
    icon: (
      <svg viewBox="0 0 32 32" className="size-7" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="6" y="8" width="20" height="16" rx="3" />
        <path d="M10 14h8M10 18h5" />
      </svg>
    ),
  },
  {
    title: "All-India oxygen pack",
    body: "Live fish leave Chembuchira in oxygen-sealed bags. Dispatch day and DOA terms are confirmed on chat.",
    icon: (
      <svg viewBox="0 0 32 32" className="size-7" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M8 22a6 6 0 1 1 0-12h11a7 7 0 1 1 1 14H8Z" />
      </svg>
    ),
  },
];

export function WhyMidhula() {
  return (
    <section id="why" className="mx-auto max-w-[1180px] px-5 py-16 md:px-8 md:py-20">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <Reveal>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-ink md:text-[2.1rem] md:leading-tight">
            Why aquarists choose Midhula Farm Hut
          </h2>
          <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-muted">
            From planted community tanks to Polar Blue show pieces, we make
            buying live ornamental fish easier — honest batches, Malayalam
            guides, and WhatsApp support straight from the farm.
          </p>
          <div className="mt-6 flex gap-4 text-muted">
            <a href={BRAND_INFO.social.instagram.url} target="_blank" rel="noreferrer" aria-label="Instagram" className="hover:text-ink">
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.8" fill="currentColor"/></svg>
            </a>
            <a href={BRAND_INFO.social.youtube.url} target="_blank" rel="noreferrer" aria-label="YouTube" className="hover:text-ink">
              <svg viewBox="0 0 24 24" className="size-5" fill="currentColor"><path d="M23 12.2s0-3.2-.4-4.6c-.2-.9-.9-1.6-1.8-1.8C19.2 5.4 12 5.4 12 5.4s-7.2 0-8.8.4c-.9.2-1.6.9-1.8 1.8C1 9 1 12.2 1 12.2s0 3.2.4 4.6c.2.9.9 1.6 1.8 1.8 1.6.4 8.8.4 8.8.4s7.2 0 8.8-.4c.9-.2 1.6-.9 1.8-1.8.4-1.4.4-4.6.4-4.6zM9.8 15.5v-6.6l6.2 3.3-6.2 3.3z"/></svg>
            </a>
            <a href={BRAND_INFO.social.facebook.url} target="_blank" rel="noreferrer" aria-label="Facebook" className="hover:text-ink">
              <svg viewBox="0 0 24 24" className="size-5" fill="currentColor"><path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h2.6l.4-3H13v-2c0-.6.4-1 1-1z"/></svg>
            </a>
          </div>
          <div className="mt-10 grid grid-cols-3 gap-4 text-center">
            {[
              { n: "91.6K", l: "YouTube family" },
              { n: "729", l: "Malayalam guides" },
              { n: "9", l: "Signature varieties" },
            ].map((s) => (
              <div key={s.l}>
                <div className="font-display text-2xl font-extrabold md:text-3xl">{s.n}</div>
                <div className="mt-1 text-xs text-muted">{s.l}</div>
              </div>
            ))}
          </div>
          </Reveal>
        </div>

        <div className="flex flex-col gap-4 lg:col-span-6">
          {FEATURES.map((f) => (
            <div key={f.title} className="flex gap-4 rounded-3xl bg-card p-5 transition-transform duration-500 hover:-translate-y-1 md:p-6">
              <div className="grid size-14 shrink-0 place-items-center rounded-2xl bg-white text-navy shadow-sm">
                {f.icon}
              </div>
              <div>
                <h3 className="font-display text-lg font-bold">{f.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{f.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
