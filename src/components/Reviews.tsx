"use client";

import { REVIEWS, REVIEW_STATS } from "@/data/farmData";

export function Reviews({ preview = false }: { preview?: boolean }) {
  return (
    <section id="reviews" className="px-3 py-4 md:px-8 md:py-16">
      <div className="mx-auto max-w-[1180px]">
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">Reviews</p>
            <h2 className="mt-1 font-display text-[1.25rem] font-extrabold tracking-tight md:mt-2 md:text-3xl">
              Keepers who ordered from the farm
            </h2>
            <p className="mt-1 text-xs text-muted md:mt-2 md:text-sm">
              Google {REVIEW_STATS.google} · Justdial {REVIEW_STATS.justdial} ({REVIEW_STATS.justdialCount})
            </p>
          </div>
          {preview ? (
            <a href="/reviews" className="shrink-0 text-xs font-semibold text-navy underline md:hidden">
              All
            </a>
          ) : null}
        </div>
        <div className="no-scrollbar mt-4 flex gap-3 overflow-x-auto pb-1 md:mt-8 md:grid md:grid-cols-2 md:overflow-visible md:pb-0">
          {REVIEWS.map((r) => (
            <blockquote
              key={r.quote}
              className="w-[80%] shrink-0 rounded-2xl bg-soft p-4 md:w-auto md:rounded-3xl md:p-6"
            >
              <p className="line-clamp-3 text-[14px] leading-relaxed text-ink md:line-clamp-none md:text-[15px]">
                “{r.quote}”
              </p>
              <footer className="mt-3 text-xs md:mt-4 md:text-sm">
                <span className="font-semibold">{r.name}</span>
                <span className="text-muted"> · {r.meta}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
