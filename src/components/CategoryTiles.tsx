"use client";

import { CATALOGUE_CATEGORIES } from "@/lib/catalogue";

export function CategoryTiles({
  active,
  onPick,
}: {
  active: string;
  onPick: (slug: string) => void;
}) {
  return (
    <section className="px-3 pt-6 md:px-8 md:pt-8" aria-label="Shop by category">
      <div className="mx-auto max-w-[1180px]">
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">
              Shop by category
            </p>
            <h2 className="mt-1 font-display text-[1.35rem] font-extrabold tracking-tight md:text-2xl">
              What are you looking for?
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onPick("")}
            className="shrink-0 text-sm font-semibold text-navy underline"
          >
            All 120
          </button>
        </div>
        <div className="no-scrollbar mt-4 flex gap-2.5 overflow-x-auto pb-1 md:grid md:grid-cols-4 md:gap-3 md:overflow-visible lg:grid-cols-8">
          {CATALOGUE_CATEGORIES.map((cat) => {
            const on = active === cat.slug;
            return (
              <button
                type="button"
                key={cat.slug}
                onClick={() => onPick(cat.slug)}
                className={`w-[7.5rem] shrink-0 overflow-hidden rounded-2xl text-left md:w-auto ${
                  on ? "ring-2 ring-navy" : "ring-1 ring-line"
                }`}
              >
                <img src={cat.image} alt="" className="aspect-square w-full object-cover" />
                <span className="block truncate bg-white px-2 py-2 text-[10px] font-semibold uppercase tracking-wide text-navy md:text-[11px]">
                  {cat.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
