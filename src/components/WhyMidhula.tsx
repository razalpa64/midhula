"use client";

import { BRAND_INFO } from "@/data/farmData";
import { Reveal } from "./ui";

const LINES = [
  "Raised in our own ponds",
  "Nerding out on colour",
  "Allergic to trader lots",
];

export function WhyMidhula() {
  return (
    <section id="why" className="px-5 py-14 md:px-12 md:py-24">
      <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-muted">
        A bit about us
      </p>
      <div className="mt-6 space-y-1 md:space-y-2">
        {LINES.map((line, i) => (
          <Reveal key={line} delay={i * 0.08} y={28}>
            <h2 className="font-serif text-[clamp(1.85rem,5.5vw,4.2rem)] leading-[1.05] tracking-tight">
              {line}
            </h2>
          </Reveal>
        ))}
      </div>
      <Reveal delay={0.2} y={20}>
        <p className="mt-8 max-w-xl text-[15px] leading-relaxed text-muted md:text-base">
          From planted community tanks to Polar Blue show pieces — honest batches,
          Malayalam guides, and WhatsApp support straight from Nooluvally.
        </p>
        <div className="mt-6 flex gap-2 text-ink">
          <a
            href={BRAND_INFO.social.instagram.url}
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="grid size-11 place-items-center rounded-full hover:opacity-60"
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
            className="grid size-11 place-items-center rounded-full hover:opacity-60"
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
            className="grid size-11 place-items-center rounded-full hover:opacity-60"
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="currentColor">
              <path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h2.6l.4-3H13v-2c0-.6.4-1 1-1z" />
            </svg>
          </a>
        </div>
        <div className="mt-10 flex flex-wrap gap-8 text-ink">
          {[
            { n: "91.6K", l: "YouTube family" },
            { n: "729", l: "Malayalam guides" },
            { n: "9", l: "Signature varieties" },
          ].map((s) => (
            <div key={s.l}>
              <div className="font-serif text-3xl md:text-4xl">{s.n}</div>
              <div className="mt-1 text-xs text-muted">{s.l}</div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
