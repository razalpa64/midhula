"use client";

import { useEffect, useMemo, useState } from "react";
import {
  FISH_CATEGORIES,
  FISH_COLLECTION,
  type FishCategory,
  type FishItem,
} from "@/data/farmData";
import { IconBag, IconMinus, IconPlus, IconSearch } from "./ui";

export function Collection({
  quantities,
  activeCategory,
  searchQuery,
  onChangeCategory,
  onAddToBag,
  onUpdateQty,
  onQuickView,
  onClearSearch,
}: {
  quantities: Record<string, number>;
  activeCategory: FishCategory;
  searchQuery: string;
  onChangeCategory: (category: FishCategory) => void;
  onAddToBag: (fish: FishItem) => void;
  onUpdateQty: (id: string, delta: number) => void;
  onQuickView: (fish: FishItem) => void;
  onClearSearch: () => void;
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

  const reset = () => {
    setLocalQ("");
    onClearSearch();
    onChangeCategory("All");
  };

  return (
    <section id="collection" className="px-4 pb-8 md:px-8">
      <div className="mx-auto max-w-[1180px] rounded-[32px] bg-soft px-5 py-10 md:px-10 md:py-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl font-extrabold tracking-tight md:text-3xl">
              Top varieties
            </h2>
            <p className="mt-2 max-w-md text-sm text-muted">
              Add what you want, set the quantity, then send the bag on WhatsApp.
              Price and dispatch are confirmed before you pay.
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
              type="button"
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

        <p className="mt-5 text-xs text-muted">
          {filtered.length} {filtered.length === 1 ? "variety" : "varieties"}
        </p>

        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((fish) => {
            const qty = quantities[fish.id] ?? 0;
            return (
              <article key={fish.id} className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm transition-transform duration-500 ease-out hover:-translate-y-1.5 hover:shadow-lg">
                <button
                  type="button"
                  onClick={() => onQuickView(fish)}
                  className="relative block aspect-[4/5] w-full overflow-hidden"
                >
                  <img
                    src={fish.imageSrc}
                    alt={fish.imageAlt}
                    className="h-full w-full object-cover transition-all duration-700 group-hover:scale-105 group-hover:opacity-0"
                  />
                  <img
                    src={fish.hoverImageSrc}
                    alt=""
                    className="absolute inset-0 h-full w-full scale-105 object-cover opacity-0 transition-all duration-700 group-hover:scale-100 group-hover:opacity-100"
                  />
                  <span className="absolute right-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-navy">
                    Price on WhatsApp
                  </span>
                  {qty > 0 ? (
                    <span className="absolute left-3 top-3 rounded-full bg-navy px-2.5 py-1 text-[11px] font-semibold text-white">
                      In bag · {qty}
                    </span>
                  ) : null}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/80 to-transparent p-4 text-left text-white">
                    <h3 className="font-display text-lg font-bold leading-tight">{fish.name}</h3>
                    <p className="mt-1 text-xs text-white/80">{fish.category} · Thrissur, Kerala</p>
                  </div>
                </button>
                <div className="mt-auto flex items-center justify-between gap-2 px-4 py-3">
                  <p className="min-w-0 truncate text-xs text-muted">{fish.careNote}</p>
                  {qty === 0 ? (
                    <button
                      type="button"
                      onClick={() => onAddToBag(fish)}
                      className="flex shrink-0 items-center gap-1.5 rounded-full bg-navy px-3 py-2 text-[11px] font-semibold text-white"
                    >
                      <IconBag className="size-3.5" />
                      Add
                    </button>
                  ) : (
                    <div className="flex shrink-0 items-center gap-1 rounded-full border border-line bg-soft px-1 py-1">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(fish.id, -1)}
                        className="grid size-7 place-items-center"
                        aria-label={`Decrease ${fish.name}`}
                      >
                        <IconMinus className="size-3" />
                      </button>
                      <span className="w-5 text-center text-sm font-bold tabular-nums">{qty}</span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(fish.id, 1)}
                        className="grid size-7 place-items-center"
                        aria-label={`Increase ${fish.name}`}
                      >
                        <IconPlus className="size-3" />
                      </button>
                    </div>
                  )}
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
              onClick={reset}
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
