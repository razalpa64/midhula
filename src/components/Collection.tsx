"use client";

import { useEffect, useMemo, useState } from "react";
import {
  FISH_CATEGORIES,
  FISH_COLLECTION,
  type FishCategory,
  type FishItem,
} from "@/data/farmData";
import { IconBag, IconCheck, IconSearch } from "./ui";

export function Collection({
  quantities,
  activeCategory,
  searchQuery,
  onChangeCategory,
  onToggleSelect,
  onQuickView,
}: {
  quantities: Record<string, number>;
  activeCategory: FishCategory;
  searchQuery: string;
  onChangeCategory: (category: FishCategory) => void;
  onToggleSelect: (fish: FishItem) => void;
  onQuickView: (fish: FishItem) => void;
}) {
  const [localQ, setLocalQ] = useState(searchQuery);
  useEffect(() => {
    setLocalQ(searchQuery);
  }, [searchQuery]);
  const q = localQ.trim().toLowerCase();

  const filtered = useMemo(() => {
    return FISH_COLLECTION.filter((fish) => {
      const inCat = activeCategory === "All" || fish.category === activeCategory;
      if (!inCat) return false;
      if (!q) return true;
      return (
        fish.name.toLowerCase().includes(q) ||
        fish.category.toLowerCase().includes(q) ||
        fish.careNote.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, q]);

  return (
    <section id="collection" className="px-4 pb-8 md:px-8">
      <div className="mx-auto max-w-[1180px] rounded-[32px] bg-soft px-5 py-10 md:px-10 md:py-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl font-extrabold tracking-tight md:text-3xl">
              Top varieties
            </h2>
            <p className="mt-2 max-w-md text-sm text-muted">
              From planted community tanks to show-fin centrepieces — pick a
              batch, add it to your bag, confirm live price on WhatsApp.
            </p>
          </div>
          <label className="relative w-full max-w-xs">
            <span className="sr-only">Search varieties</span>
            <IconSearch className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
            <input
              id="shop-search"
              value={localQ}
              onChange={(e) => setLocalQ(e.target.value)}
              placeholder="Search guppies, bettas…"
              className="w-full rounded-full border border-line bg-white py-2.5 pl-10 pr-4 text-sm outline-none"
            />
          </label>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {FISH_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => onChangeCategory(cat)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold ${
                activeCategory === cat
                  ? "bg-navy text-white"
                  : "bg-white text-muted"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((fish) => {
            const qty = quantities[fish.id] ?? 0;
            return (
              <article key={fish.id} className="group overflow-hidden rounded-3xl bg-white shadow-sm">
                <button
                  type="button"
                  onClick={() => onQuickView(fish)}
                  className="relative block aspect-[4/5] w-full overflow-hidden"
                >
                  <img
                    src={fish.imageSrc}
                    alt={fish.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute right-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-navy">
                    Price on WhatsApp
                  </span>
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/80 to-transparent p-4 text-left text-white">
                    <h3 className="font-display text-lg font-bold leading-tight">{fish.name}</h3>
                    <p className="mt-1 text-xs text-white/80">{fish.category} · Thrissur, Kerala</p>
                  </div>
                </button>
                <div className="flex items-center justify-between gap-2 px-4 py-3">
                  <p className="truncate text-xs text-muted">{fish.careNote}</p>
                  <button
                    onClick={() => onToggleSelect(fish)}
                    className={`grid size-9 shrink-0 place-items-center rounded-full ${
                      qty > 0 ? "bg-navy text-white" : "bg-soft text-navy"
                    }`}
                    aria-label={qty > 0 ? "In bag" : "Add to bag"}
                  >
                    {qty > 0 ? <IconCheck className="size-4" /> : <IconBag className="size-4" />}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {filtered.length === 0 ? (
          <div className="mt-10 text-center">
            <p className="text-sm text-muted">No varieties match that search.</p>
            <button
              type="button"
              onClick={() => {
                setLocalQ("");
                onChangeCategory("All");
              }}
              className="mt-4 rounded-full bg-navy px-5 py-2 text-sm font-semibold text-white"
            >
              Reset shop
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
