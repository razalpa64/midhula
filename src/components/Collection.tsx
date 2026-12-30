"use client";

import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import {
  FISH_CATEGORIES,
  FISH_COLLECTION,
  type FishCategory,
  type FishItem,
} from "@/data/farmData";
import {
  EASE,
  IconBag,
  IconCheck,
  IconSearch,
  Reveal,
  SectionHeader,
} from "./ui";

export function Collection({
  quantities,
  activeCategory,
  ready = true,
  onChangeCategory,
  onToggleSelect,
  onQuickView,
}: {
  quantities: Record<string, number>;
  activeCategory: FishCategory;
  ready?: boolean;
  onChangeCategory: (category: FishCategory) => void;
  onToggleSelect: (fish: FishItem) => void;
  onQuickView: (fish: FishItem) => void;
}) {
  const [query, setQuery] = useState("");

  const counts = useMemo(() => {
    const map = new Map<FishCategory, number>();
    map.set("All", FISH_COLLECTION.length);
    FISH_COLLECTION.forEach((fish) => {
      map.set(fish.category, (map.get(fish.category) ?? 0) + 1);
    });
    return map;
  }, []);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return FISH_COLLECTION.filter((fish) => {
      const inCat = activeCategory === "All" || fish.category === activeCategory;
      if (!inCat) return false;
      if (!needle) return true;
      return (
        fish.name.toLowerCase().includes(needle) ||
        fish.category.toLowerCase().includes(needle) ||
        fish.careNote.toLowerCase().includes(needle) ||
        fish.shortDescription.toLowerCase().includes(needle)
      );
    });
  }, [activeCategory, query]);

  return (
    <section id="collection" className="relative px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeader
            index="01"
            label="Shop"
            title={
              <>
                Add to bag.
                <br />
                Confirm <span className="font-serif italic font-normal normal-case tracking-normal text-lime">live.</span>
              </>
            }
            description="Nine farm-bred varieties. Tap a card for the care sheet, add what you want, then send the bag on WhatsApp — price and dispatch are confirmed before you pay."
          />
          <Reveal delay={0.15} className="w-full max-w-md">
            <label className="relative block">
              <span className="sr-only">Search the collection</span>
              <IconSearch className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-fog" />
              <input
                id="shop-search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search guppies, bettas, moina…"
                className="w-full rounded-full border border-line bg-pond py-3.5 pl-11 pr-4 font-body text-sm text-cream outline-none transition-colors placeholder:text-fog/70 focus:border-lime/60"
              />
            </label>
          </Reveal>
        </div>

        <div className="mt-10 flex flex-wrap gap-2">
          {FISH_CATEGORIES.map((category) => {
            const count = counts.get(category) ?? 0;
            const active = activeCategory === category;
            return (
              <button
                key={category}
                onClick={() => onChangeCategory(category)}
                className={`rounded-full border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] transition-all duration-300 ${
                  active
                    ? "border-lime bg-lime font-semibold text-abyss"
                    : "border-line text-fog hover:border-lime/50 hover:text-cream"
                }`}
              >
                {category}
                <span className={`ml-1.5 ${active ? "text-abyss/60" : "text-fog/60"}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-fog">
          {filtered.length} {filtered.length === 1 ? "variety" : "varieties"} · live price on WhatsApp
        </p>

        <motion.div layout className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {!ready
            ? Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="overflow-hidden rounded-3xl border border-line">
                  <div className="skeleton aspect-[4/5]" />
                  <div className="space-y-3 p-5">
                    <div className="skeleton h-3 w-24 rounded-full" />
                    <div className="skeleton h-6 w-3/4 rounded-full" />
                    <div className="skeleton h-10 w-full rounded-full" />
                  </div>
                </div>
              ))
            : null}

          {ready ? (
            <AnimatePresence mode="popLayout">
              {filtered.map((fish) => {
                const qty = quantities[fish.id] ?? 0;
                return (
                  <motion.article
                    key={fish.id}
                    layout
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.4, ease: EASE }}
                    className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-pond"
                  >
                    <button
                      type="button"
                      onClick={() => onQuickView(fish)}
                      data-cursor="View"
                      className="relative aspect-[4/5] overflow-hidden bg-moss text-left"
                    >
                      <img
                        src={fish.imageSrc}
                        alt={fish.imageAlt}
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-shape group-hover:scale-[1.06] group-hover:opacity-0"
                      />
                      <img
                        src={fish.hoverImageSrc}
                        alt=""
                        loading="lazy"
                        className="absolute inset-0 h-full w-full scale-[1.06] object-cover opacity-0 transition-all duration-700 ease-shape group-hover:scale-100 group-hover:opacity-100"
                      />
                      <div className="absolute left-4 top-4 font-mono text-[10px] uppercase tracking-[0.2em] text-cream/80">
                        {fish.index} · {fish.category}
                      </div>
                      {qty > 0 ? (
                        <div className="absolute right-4 top-4 rounded-full bg-lime px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-abyss">
                          In bag · {qty}
                        </div>
                      ) : null}
                    </button>

                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="font-display text-xl font-extrabold uppercase leading-tight tracking-tight">
                        {fish.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-fog">{fish.careNote}</p>
                      <div className="mt-4 flex items-end justify-between gap-3">
                        <div>
                          <p className="font-display text-lg font-black tracking-tight text-lime">
                            Live price
                          </p>
                          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-fog">
                            Confirmed on WhatsApp
                          </p>
                        </div>
                        <p className="max-w-[40%] text-right font-mono text-[9px] uppercase tracking-[0.14em] text-fog">
                          {fish.availabilityLabel}
                        </p>
                      </div>
                      <div className="mt-5 flex gap-2">
                        <button
                          onClick={() => onToggleSelect(fish)}
                          className={`flex flex-1 items-center justify-center gap-2 rounded-full py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] transition-all duration-300 ${
                            qty > 0
                              ? "bg-lime text-abyss"
                              : "bg-cream text-abyss hover:bg-lime"
                          }`}
                        >
                          {qty > 0 ? (
                            <>
                              <IconCheck className="size-4" /> In bag
                            </>
                          ) : (
                            <>
                              <IconBag className="size-4" /> Add to bag
                            </>
                          )}
                        </button>
                        <button
                          onClick={() => onQuickView(fish)}
                          className="rounded-full border border-line px-4 font-mono text-[10px] uppercase tracking-[0.16em] text-fog transition-colors hover:border-lime/50 hover:text-lime"
                        >
                          Details
                        </button>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          ) : null}
        </motion.div>

        {ready && filtered.length === 0 ? (
          <div className="mt-16 rounded-3xl border border-line px-6 py-16 text-center">
            <p className="font-display text-2xl font-bold uppercase tracking-tight">
              Nothing matches that search
            </p>
            <p className="mt-3 text-sm text-fog">
              Try another variety, or send us a WhatsApp with what you need.
            </p>
            <button
              onClick={() => {
                setQuery("");
                onChangeCategory("All");
              }}
              className="mt-6 rounded-full bg-lime px-6 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-abyss"
            >
              Reset shop
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
