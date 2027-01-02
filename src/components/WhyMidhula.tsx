"use client";

import { BRAND_INFO } from "@/data/farmData";

const FEATURES = [
  {
    title: "Farm-bred stock",
    body: "Raised in our own Nooluvally ponds, acclimatised to Indian water. Not wild-caught or trader-passed.",
    icon: (
      <svg viewBox="0 0 32 32" className="size-5 md:size-6" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M6 22V10l10-6 10 6v12l-10 6-10-6Z" />
        <path d="M16 16v12M6 10l10 6 10-6" />
      </svg>
    ),
  },
  {
    title: "One WhatsApp enquiry",
    body: "Add varieties to your bag, send the list, and confirm live price and dispatch before you pay.",
    icon: (
      <svg viewBox="0 0 32 32" className="size-5 md:size-6" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="6" y="8" width="20" height="16" rx="3" />
        <path d="M10 14h8M10 18h5" />
      </svg>
    ),
  },
  {
    title: "All-India oxygen pack",
    body: "Live fish leave Chembuchira in oxygen-sealed bags. Dispatch day and DOA terms are confirmed on chat.",
    icon: (
      <svg viewBox="0 0 32 32" className="size-5 md:size-6" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M8 22a6 6 0 1 1 0-12h11a7 7 0 1 1 1 14H8Z" />
      </svg>
    ),
  },
];

const STATS = [
  { n: BRAND_INFO.social.youtube.subscribers, l: "YouTube family" },
  { n: BRAND_INFO.social.youtube.videos, l: "Malayalam guides" },
  { n: "120", l: "Listed products" },
];

export function WhyMidhula() {
  return (
    <section id="why" className="px-3 py-6 md:px-8 md:py-16">
      <div className="relative mx-auto max-w-[1180px] overflow-hidden rounded-[26px] bg-abyss px-5 py-7 text-white md:rounded-[36px] md:px-12 md:py-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-white/[0.06] blur-3xl"
        />
        <div className="relative grid gap-7 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/70">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-white" />
              Why Midhula
            </p>
            <h2 className="mt-2 font-display text-[1.5rem] font-extrabold leading-[1.1] tracking-tight md:text-[2.4rem]">
              <span className="md:hidden">Farm-bred, and honest about it.</span>
              <span className="hidden md:inline">Why aquarists choose Midhula Farm Hut</span>
            </h2>
            <p className="mt-3 hidden max-w-lg text-[15px] leading-relaxed text-white/75 md:block">
              From planted community tanks to Polar Blue show pieces: honest batches, Malayalam guides, and WhatsApp
              support straight from the farm.
            </p>

            <dl className="mt-6 grid grid-cols-3 gap-2 md:mt-9 md:gap-3">
              {STATS.map((s) => (
                <div key={s.l} className="rounded-2xl bg-white/[0.08] px-2 py-3 text-center md:px-4 md:py-5 md:text-left">
                  <dt className="text-[10px] leading-tight text-white/70 md:text-xs">{s.l}</dt>
                  <dd className="mt-1 font-display text-xl font-extrabold md:text-3xl">{s.n}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 hidden items-center gap-2 text-white/70 md:flex">
              <a
                href={BRAND_INFO.social.instagram.url}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="grid size-10 place-items-center rounded-full hover:bg-white/10 hover:text-white"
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
                className="grid size-10 place-items-center rounded-full hover:bg-white/10 hover:text-white"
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
                className="grid size-10 place-items-center rounded-full hover:bg-white/10 hover:text-white"
              >
                <svg viewBox="0 0 24 24" className="size-5" fill="currentColor">
                  <path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h2.6l.4-3H13v-2c0-.6.4-1 1-1z" />
                </svg>
              </a>
            </div>
          </div>

          <ul className="flex flex-col gap-2.5 lg:col-span-7 md:gap-4">
            {FEATURES.map((f) => (
              <li
                key={f.title}
                className="flex items-start gap-3 rounded-2xl bg-white/[0.07] p-3.5 ring-1 ring-white/10 md:gap-5 md:rounded-3xl md:p-6"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white text-on-white md:size-12 md:rounded-2xl">
                  {f.icon}
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-[15px] font-bold md:text-lg">{f.title}</span>
                  <span className="mt-1 block text-[13px] leading-relaxed text-white/75 md:text-[15px]">{f.body}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
