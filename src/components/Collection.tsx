"use client";

import { useEffect, useMemo, useState } from "react";
import {
  FISH_CATEGORIES,
  FISH_COLLECTION,
  type FishCategory,
  type FishItem,
} from "@/data/farmData";
import { IconBag, IconMinus, IconPlus } from "./ui";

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
    const list = FISH_COLLECTION.filter((fish) => {
      const inCat = activeCategory === "All" || fish.category === activeCategory;
      if (!inCat) return false;
      if (!q) return true;
      return (
        fish.name.toLowerCase().includes(q) ||
        fish.category.toLowerCase().includes(q) ||
        fish.careNote.toLowerCase().includes(q)
      );
    });
    return [...list].sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
  }, [activeCategory, q]);

  const reset = () => {
    setLocalQ("");
    onClearSearch();
    onChangeCategory("All");
  };

  return (
    <section id="collection" className="px-3 pb-6 md:px-8 md:pb-8">
      <div className="mx-auto max-w-[1180px] rounded-[24px] bg-soft px-3 py-7 md:rounded-[32px] md:px-10 md:py-12">
        <div>
          <h2 className="font-display text-[1.65rem] font-extrabold tracking-tight md:text-3xl">
            Shop the collection
          </h2>
          <p className="mt-1.5 max-w-md text-[13px] leading-relaxed text-muted md:mt-2 md:text-sm">
            Add what you want, set the quantity, then send the bag on WhatsApp.
            Price is confirmed with live batch photos before you pay.{" "}
            <a href="/shop" className="font-semibold text-navy underline">
              Open the full catalogue (120 items)
            </a>
          </p>
          <ul className="mt-3 flex flex-wrap gap-2 text-[11px] font-semibold text-navy">
            <li className="rounded-full bg-white px-3 py-1">WhatsApp price</li>
            <li className="rounded-full bg-white px-3 py-1">Oxygen packed</li>
            <li className="rounded-full bg-white px-3 py-1">Farm-bred · Thrissur</li>
          </ul>
        </div>

        <div className="sticky top-[calc(6.5rem+env(safe-area-inset-top))] z-20 -mx-1 mt-5 bg-soft/95 py-2 backdrop-blur-md md:static md:mx-0 md:bg-transparent md:py-0 md:backdrop-blur-none">
          <div className="no-scrollbar flex gap-2 overflow-x-auto px-1 pb-1 md:flex-wrap md:overflow-visible md:px-0">
            {FISH_CATEGORIES.map((cat) => (
              <button
                type="button"
                key={cat}
                onClick={() => onChangeCategory(cat)}
                className={`shrink-0 rounded-full px-3.5 py-2 text-[12px] font-semibold md:px-4 md:py-1.5 md:text-xs ${
                  activeCategory === cat ? "bg-navy text-white" : "bg-white text-muted"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <p className="mt-3 text-xs text-muted md:mt-5">
          {filtered.length} {filtered.length === 1 ? "variety" : "varieties"}
        </p>

        <div className="mt-3 grid grid-cols-2 gap-2.5 sm:gap-5 lg:grid-cols-4">
          {filtered.map((fish) => {
            const qty = quantities[fish.id] ?? 0;
            return (
              <article
                key={fish.id}
                className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm md:rounded-3xl md:transition-transform md:duration-500 md:ease-out md:hover:-translate-y-1.5 md:hover:shadow-lg"
              >
                <button
                  type="button"
                  onClick={() => onQuickView(fish)}
                  className="relative block aspect-[4/5] w-full overflow-hidden"
                >
                  <img
                    src={fish.imageSrc}
                    alt={fish.imageAlt}
                    className="h-full w-full object-cover md:transition-all md:duration-700 md:group-hover:scale-105 md:group-hover:opacity-0"
                  />
                  <img
                    src={fish.hoverImageSrc}
                    alt=""
                    className="absolute inset-0 hidden h-full w-full scale-105 object-cover opacity-0 md:block md:transition-all md:duration-700 md:group-hover:scale-100 md:group-hover:opacity-100"
                  />
                  {fish.featured ? (
                    <span className="absolute right-2 top-2 rounded-full bg-white/95 px-2 py-0.5 text-[10px] font-semibold text-navy md:right-3 md:top-3">
                      Popular
                    </span>
                  ) : null}
                  {qty > 0 ? (
                    <span className="absolute left-2 top-2 rounded-full bg-navy px-2 py-0.5 text-[10px] font-semibold text-white md:left-3 md:top-3 md:px-2.5 md:py-1 md:text-[11px]">
                      {qty}
                    </span>
                  ) : null}
                </button>
                <div className="flex flex-1 flex-col gap-2 p-2.5 md:px-4 md:py-3">
                  <button type="button" onClick={() => onQuickView(fish)} className="text-left">
                    <h3 className="line-clamp-2 font-display text-[13px] font-bold leading-tight md:text-lg">
                      {fish.name}
                    </h3>
                    <p className="mt-0.5 text-[10px] text-muted md:text-xs">
                      {fish.category}
                      <span className="hidden md:inline"> · Thrissur, Kerala</span>
                    </p>
                    <p className="mt-1 hidden truncate text-xs text-muted md:block">{fish.careNote}</p>
                  </button>
                  {qty === 0 ? (
                    <button
                      type="button"
                      onClick={() => onAddToBag(fish)}
                      className="mt-auto flex min-h-10 w-full items-center justify-center gap-1.5 rounded-full bg-navy px-3 py-2 text-[11px] font-semibold text-white"
                    >
                      <IconBag className="size-3.5" />
                      Add
                    </button>
                  ) : (
                    <div className="mt-auto flex min-h-10 w-full items-center justify-between rounded-full border border-line bg-soft px-1 py-1">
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
              className="mt-4 min-h-11 rounded-full bg-navy px-5 py-2 text-sm font-semibold text-white"
            >
              Reset shop
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
