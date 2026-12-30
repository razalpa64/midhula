"use client";

import { AnimatePresence, motion } from "motion/react";
import {
  FISH_CATEGORIES,
  FISH_COLLECTION,
  type FishCategory,
  type FishItem,
} from "@/data/farmData";
import {
  EASE,
  IconCheck,
  IconPlus,
  Reveal,
  SectionHeader,
  Tilt,
} from "./ui";

export function Collection({
  quantities,
  activeCategory,
  onChangeCategory,
  onToggleSelect,
  onQuickView,
}: {
  quantities: Record<string, number>;
  activeCategory: FishCategory;
  onChangeCategory: (category: FishCategory) => void;
  onToggleSelect: (fish: FishItem) => void;
  onQuickView: (fish: FishItem) => void;
}) {
  const filtered =
    activeCategory === "All"
      ? FISH_COLLECTION
      : FISH_COLLECTION.filter((fish) => fish.category === activeCategory);

  return (
    <section id="collection" className="relative px-5 py-28 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeader
            index="03"
            label="The collection"
            title={
              <>
                Pick your <span className="text-outline-lime">fish.</span>
              </>
            }
            description="Nine signature varieties, each raised on the farm. Tap a card for the full care sheet, or add straight to your enquiry list."
          />
          <Reveal delay={0.2} className="shrink-0">
            <div className="flex flex-wrap gap-2">
              {FISH_CATEGORIES.map((category) => (
                <button
                  key={category}
                  onClick={() => onChangeCategory(category)}
                  className={`rounded-full border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] transition-all duration-300 ${
                    activeCategory === category
                      ? "border-lime bg-lime font-semibold text-abyss"
                      : "border-line text-fog hover:border-lime/50 hover:text-cream"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <motion.div layout className="mt-16 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((fish) => {
              const qty = quantities[fish.id] ?? 0;
              return (
                <motion.article
                  key={fish.id}
                  layout
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="group"
                >
                  <Tilt max={5} className="relative">
                    <div
                      className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-line bg-moss"
                      data-cursor="View"
                      onClick={() => onQuickView(fish)}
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
                      <div className="absolute inset-0 bg-gradient-to-t from-abyss/95 via-abyss/15 to-transparent" />

                      <div className="absolute left-5 top-5 font-mono text-[10px] uppercase tracking-[0.22em] text-cream/80">
                        {fish.index}
                      </div>
                      {qty > 0 ? (
                        <div className="absolute right-5 top-5 flex items-center gap-1.5 rounded-full bg-lime px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-abyss">
                          <IconCheck className="size-3" /> Added
                        </div>
                      ) : null}

                      <div className="absolute inset-x-0 bottom-0 p-6">
                        <h3 className="font-display text-2xl font-extrabold uppercase leading-none tracking-tight">
                          {fish.name}
                        </h3>
                        <p className="mt-2.5 text-sm text-cream/70">{fish.careNote}</p>
                        <div className="mt-5 flex items-center justify-between gap-3">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onQuickView(fish);
                            }}
                            className="font-mono text-[10px] uppercase tracking-[0.18em] text-fog underline decoration-lime/50 underline-offset-4 transition-colors hover:text-lime"
                          >
                            Quick view
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onToggleSelect(fish);
                            }}
                            aria-label={qty > 0 ? `Remove ${fish.name} from enquiry` : `Add ${fish.name} to enquiry`}
                            className={`grid size-10 place-items-center rounded-full border transition-all duration-300 ${
                              qty > 0
                                ? "border-lime bg-lime text-abyss"
                                : "border-cream/30 text-cream hover:border-lime hover:bg-lime hover:text-abyss"
                            }`}
                          >
                            {qty > 0 ? <IconCheck className="size-4" /> : <IconPlus className="size-4" />}
                          </button>
                        </div>
                      </div>
                    </div>
                  </Tilt>
                  <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-fog">
                    {fish.availabilityLabel}
                  </p>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
