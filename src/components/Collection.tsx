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
    <section id="collection" className="px-4 pb-10 md:px-12 md:pb-16">
      <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-muted">
        The collection
      </p>
      <div className="mt-4 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <h2 className="font-serif text-[clamp(2.1rem,5vw,3.8rem)] leading-[0.95]">
          Selected varieties
        </h2>
        <label className="relative w-full md:max-w-xs">
          <span className="sr-only">Search varieties</span>
          <IconSearch className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <input
            id="shop-search"
            value={localQ}
            onChange={(e) => setLocalQ(e.target.value)}
            placeholder="Search guppies, bettas…"
            className="w-full rounded-full border border-line bg-card py-3 pl-10 pr-4 text-base outline-none md:py-2.5 md:text-sm"
          />
        </label>
      </div>

      <div className="sticky top-[calc(3.25rem+env(safe-area-inset-top))] z-20 mt-6 bg-page/95 py-2 backdrop-blur-md">
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1 md:flex-wrap md:overflow-visible">
          {FISH_CATEGORIES.map((cat) => (
            <button
              type="button"
              key={cat}
              onClick={() => onChangeCategory(cat)}
              className={`shrink-0 rounded-full px-3.5 py-2 text-[12px] font-semibold ${
                activeCategory === cat ? "bg-navy text-page" : "bg-card text-muted"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-4 text-xs text-muted">
        {filtered.length} {filtered.length === 1 ? "variety" : "varieties"}
      </p>

      <div className="mt-4 grid grid-cols-2 gap-3 md:gap-6 lg:grid-cols-3">
        {filtered.map((fish) => {
          const qty = quantities[fish.id] ?? 0;
          return (
            <article key={fish.id} className="group flex flex-col">
              <button
                type="button"
                onClick={() => onQuickView(fish)}
                className="relative block aspect-[4/5] w-full overflow-hidden rounded-2xl md:rounded-3xl"
              >
                <img
                  src={fish.imageSrc}
                  alt={fish.imageAlt}
                  className="h-full w-full object-cover transition-all duration-700 group-hover:scale-105 md:group-hover:opacity-0"
                />
                <img
                  src={fish.hoverImageSrc}
                  alt=""
                  className="absolute inset-0 hidden h-full w-full scale-105 object-cover opacity-0 transition-all duration-700 md:block md:group-hover:scale-100 md:group-hover:opacity-100"
                />
                {qty > 0 ? (
                  <span className="absolute left-2 top-2 rounded-full bg-navy px-2 py-0.5 text-[10px] font-semibold text-page md:left-3 md:top-3">
                    {qty}
                  </span>
                ) : null}
              </button>
              <div className="flex flex-1 flex-col gap-2 pt-3">
                <button type="button" onClick={() => onQuickView(fish)} className="text-left">
                  <h3 className="font-serif text-[1.05rem] leading-tight md:text-2xl">{fish.name}</h3>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.14em] text-muted">{fish.category}</p>
                </button>
                {qty === 0 ? (
                  <button
                    type="button"
                    onClick={() => onAddToBag(fish)}
                    className="mt-auto flex min-h-10 w-full items-center justify-center gap-1.5 rounded-full bg-navy px-3 py-2 text-[11px] font-semibold text-page"
                  >
                    <IconBag className="size-3.5" />
                    Add
                  </button>
                ) : (
                  <div className="mt-auto flex min-h-10 w-full items-center justify-between rounded-full border border-line bg-card px-1 py-1">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(fish.id, -1)}
                      className="grid size-8 place-items-center"
                      aria-label={`Decrease ${fish.name}`}
                    >
                      <IconMinus className="size-3" />
                    </button>
                    <span className="w-5 text-center text-sm font-bold tabular-nums">{qty}</span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(fish.id, 1)}
                      className="grid size-8 place-items-center"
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
            className="mt-4 min-h-11 rounded-full bg-navy px-5 py-2 text-sm font-semibold text-page"
          >
            Reset shop
          </button>
        </div>
      ) : null}
    </section>
  );
}
