"use client";

import { REVIEWS, REVIEW_STATS } from "@/data/farmData";
import { SectionHead } from "./SectionHead";
import { motion } from "motion/react";
import { EASE } from "./ui";

export function Reviews({ preview = false }: { preview?: boolean }) {
  return (
    <section id="reviews" className="px-3 py-6 md:px-8 md:py-16">
      <div className="mx-auto max-w-[1180px]">
        <SectionHead
          eyebrow="Reviews"
          title="Keepers who ordered from the farm"
          note={`Google ${REVIEW_STATS.google} · Justdial ${REVIEW_STATS.justdial} (${REVIEW_STATS.justdialCount})`}
          action={
            preview ? (
              <a
                href="/reviews"
                className="inline-flex min-h-11 items-center rounded-full border border-line bg-surface px-4 text-sm font-semibold text-navy md:hidden"
              >
                All reviews
              </a>
            ) : null
          }
        />

        <div className="no-scrollbar mt-5 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 md:mt-10 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible">
          {REVIEWS.map((r, i) => (
            <motion.blockquote
              key={r.quote}
              initial={{ opacity: 0, x: 8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "0px 0px -6% 0px" }}
              transition={{ duration: 0.45, delay: i * 0.05, ease: EASE }}
              className="relative w-[82%] shrink-0 snap-start rounded-2xl border border-line bg-surface p-5 md:w-auto md:rounded-3xl md:p-8"
            >
              <span aria-hidden="true" className="absolute right-4 top-2 font-display text-6xl leading-none text-navy/10 md:right-6 md:text-7xl">
                “
              </span>
              <p className="relative line-clamp-4 text-[14px] leading-relaxed text-ink md:line-clamp-none md:text-[16px]">
                {r.quote}
              </p>
              <footer className="mt-4 flex items-center gap-3 text-xs md:mt-6 md:text-sm">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-soft font-display text-[12px] font-bold text-navy md:size-10">
                  {r.name.trim().charAt(0).toUpperCase()}
                </span>
                <span className="min-w-0">
                  <span className="block font-semibold">{r.name}</span>
                  {r.source ? (
                    <a
                      href={r.source.url}
                      target="_blank"
                      rel="noreferrer"
                      className="block truncate text-muted underline underline-offset-2"
                    >
                      {r.meta} · {r.source.label}
                    </a>
                  ) : (
                    <span className="block truncate text-muted">{r.meta}</span>
                  )}
                </span>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
