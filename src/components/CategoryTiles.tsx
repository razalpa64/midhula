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
    <section className="px-3 pb-2 pt-4 md:px-8 md:pt-8" aria-label="Shop by category">
      <div className="mx-auto max-w-[1180px]">
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">
              Shop by category
            </p>
            <h2 className="mt-1 font-display text-[1.25rem] font-extrabold tracking-tight md:text-2xl">
              <span className="md:hidden">Pick a variety</span>
              <span className="hidden md:inline">What are you looking for?</span>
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
        <div className="no-scrollbar mt-3 flex gap-2.5 overflow-x-auto pb-2 md:mt-4 md:grid md:grid-cols-4 md:gap-3 md:overflow-visible md:pb-1 lg:grid-cols-8">
          {CATALOGUE_CATEGORIES.map((cat) => {
            const on = active === cat.slug;
            return (
              <button
                type="button"
                key={cat.slug}
                onClick={() => onPick(cat.slug)}
                className={`group w-[6.75rem] shrink-0 overflow-hidden rounded-2xl text-left transition-[box-shadow,transform] duration-300 active:scale-[0.97] md:w-auto md:hover:-translate-y-0.5 ${
                  on ? "ring-2 ring-navy" : "ring-1 ring-line"
                }`}
              >
                <img
                  loading="lazy"
                  decoding="async"
                  src={cat.image}
                  alt=""
                  className="aspect-square w-full object-cover md:transition-transform md:duration-700 md:group-hover:scale-[1.02]"
                />
                <span className="block truncate bg-surface px-2 py-1.5 text-[10px] font-semibold uppercase tracking-wide text-navy md:py-2 md:text-[11px]">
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
