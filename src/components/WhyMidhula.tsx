"use client";

import { BRAND_INFO } from "@/data/farmData";
import { Reveal } from "./ui";

const FEATURES = [
  {
    title: "Farm-bred stock",
    body: "Raised in our own Nooluvally ponds — acclimatised to Indian water, not wild-caught or trader-passed.",
    icon: (
      <svg viewBox="0 0 32 32" className="size-6 md:size-7" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M6 22V10l10-6 10 6v12l-10 6-10-6Z" />
        <path d="M16 16v12M6 10l10 6 10-6" />
      </svg>
    ),
  },
  {
    title: "One WhatsApp checkout",
    body: "Add varieties to your bag, send the list, and confirm live price and dispatch before you pay.",
    icon: (
      <svg viewBox="0 0 32 32" className="size-6 md:size-7" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="6" y="8" width="20" height="16" rx="3" />
        <path d="M10 14h8M10 18h5" />
      </svg>
    ),
  },
  {
    title: "All-India oxygen pack",
    body: "Live fish leave Chembuchira in oxygen-sealed bags. Dispatch day and DOA terms are confirmed on chat.",
    icon: (
      <svg viewBox="0 0 32 32" className="size-6 md:size-7" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M8 22a6 6 0 1 1 0-12h11a7 7 0 1 1 1 14H8Z" />
      </svg>
    ),
  },
];

export function WhyMidhula() {
  return (
    <section id="why" className="mx-auto max-w-[1180px] px-3 py-4 md:px-8 md:py-20">
      <div className="grid gap-4 lg:grid-cols-12 lg:gap-10 lg:gap-y-12">
        <div className="lg:col-span-6">
          <Reveal y={24}>
            <h2 className="font-display text-[1.4rem] font-extrabold tracking-tight text-ink md:text-[2.1rem] md:leading-tight">
              <span className="md:hidden">Why Midhula</span>
              <span className="hidden md:inline">Why aquarists choose Midhula Farm Hut</span>
            </h2>
            <p className="mt-2 hidden max-w-lg text-[14px] leading-relaxed text-muted md:mt-4 md:block md:text-[15px]">
              From planted community tanks to Polar Blue show pieces, we make buying live ornamental fish easier — honest batches, Malayalam guides, and WhatsApp support straight from the farm.
            </p>
            <div className="mt-5 hidden gap-2 text-muted md:flex">
              <a
                href={BRAND_INFO.social.instagram.url}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="grid size-11 place-items-center rounded-full hover:text-ink"
              >
                <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
                </svg>
              </a>
              <a
                href={BRAND_INFO.social.youtube.url}
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="grid size-11 place-items-center rounded-full hover:text-ink"
              >
                <svg viewBox="0 0 24 24" className="size-5" fill="currentColor">
                  <path d="M23 12.2s0-3.2-.4-4.6c-.2-.9-.9-1.6-1.8-1.8C19.2 5.4 12 5.4 12 5.4s-7.2 0-8.8.4c-.9.2-1.6.9-1.8 1.8C1 9 1 12.2 1 12.2s0 3.2.4 4.6c.2.9.9 1.6 1.8 1.8 1.6.4 8.8.4 8.8.4s7.2 0 8.8-.4c.9-.2 1.6-.9 1.8-1.8.4-1.4.4-4.6.4-4.6zM9.8 15.5v-6.6l6.2 3.3-6.2 3.3z" />
                </svg>
              </a>
              <a
                href={BRAND_INFO.social.facebook.url}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="grid size-11 place-items-center rounded-full hover:text-ink"
              >
                <svg viewBox="0 0 24 24" className="size-5" fill="currentColor">
                  <path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h2.6l.4-3H13v-2c0-.6.4-1 1-1z" />
                </svg>
              </a>
            </div>
            <div className="mt-7 grid grid-cols-3 gap-2 text-center md:mt-10 md:gap-4">
              {[
                { n: "91.6K", l: "YouTube family" },
                { n: "729", l: "Malayalam guides" },
                { n: "120", l: "Listed products" },
              ].map((s) => (
                <div key={s.l} className="rounded-2xl bg-card px-1 py-3 md:bg-transparent md:px-0 md:py-0">
                  <div className="font-display text-xl font-extrabold md:text-3xl">{s.n}</div>
                  <div className="mt-1 text-[10px] leading-tight text-muted md:text-xs">{s.l}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="flex flex-col gap-2 lg:col-span-6 md:gap-4">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="flex items-center gap-3 rounded-2xl bg-card p-3 md:items-start md:gap-4 md:rounded-3xl md:p-6 md:transition-transform md:duration-500 md:hover:-translate-y-1"
            >
              <div className="grid size-9 shrink-0 place-items-center rounded-xl bg-white text-navy shadow-sm md:size-14 md:rounded-2xl">
                {f.icon}
              </div>
              <div className="min-w-0">
                <h3 className="font-display text-[13px] font-bold md:text-lg">{f.title}</h3>
                <p className="mt-1 hidden text-sm leading-relaxed text-muted md:block">{f.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
