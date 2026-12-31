"use client";

import { REVIEWS, REVIEW_STATS } from "@/data/farmData";

export function Reviews() {
  return (
    <section id="reviews" className="px-4 py-12 md:px-8 md:py-16">
      <div className="mx-auto max-w-[1180px]">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">Reviews</p>
        <h2 className="mt-2 font-display text-[1.65rem] font-extrabold tracking-tight md:text-3xl">
          Keepers who ordered from the farm
        </h2>
        <p className="mt-2 text-sm text-muted">
          Google {REVIEW_STATS.google} · Justdial {REVIEW_STATS.justdial} ({REVIEW_STATS.justdialCount})
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {REVIEWS.map((r) => (
            <blockquote key={r.quote} className="rounded-3xl bg-soft p-5 md:p-6">
              <p className="text-[15px] leading-relaxed text-ink">“{r.quote}”</p>
              <footer className="mt-4 text-sm">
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
