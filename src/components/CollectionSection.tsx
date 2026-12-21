"use client";

import { useState } from "react";
import Image from "next/image";
import {
  buildFishEnquiryMessage,
  buildWhatsAppUrl,
  FISH_CATEGORIES,
  FISH_COLLECTION,
  type FishCategory,
  type FishItem,
} from "@/data/farmData";
import { CheckIcon, PlusIcon, WhatsAppIcon } from "./Icons";

interface CollectionSectionProps {
  selectedIds: string[];
  onToggleSelect: (fish: FishItem) => void;
}

export function CollectionSection({
  selectedIds,
  onToggleSelect,
}: CollectionSectionProps) {
  const [activeCategory, setActiveCategory] = useState<FishCategory>("All");

  const filteredItems =
    activeCategory === "All"
      ? FISH_COLLECTION
      : FISH_COLLECTION.filter((item) => item.category === activeCategory);

  return (
    <section
      id="collection"
      className="scroll-mt-20 bg-cream py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Heading */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-mono font-medium uppercase tracking-widest text-coral">
              Explore the Collection
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-teal-abyss sm:text-4xl">
              Ornamental Fish &amp; Live Feeds
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">
              Because live farm batches change each week, we confirm exact
              strains, pricing, and fresh tank videos directly with you on
              WhatsApp before you order.
            </p>
          </div>

          <p className="text-xs text-ink-muted lg:text-right">
            Showing{" "}
            <span className="font-semibold text-teal-abyss">
              {filteredItems.length}
            </span>{" "}
            {filteredItems.length === 1 ? "variety" : "varieties"} · Representative
            species visuals
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="group"
          aria-label="Filter fish collection by category"
          className="mt-8 flex flex-wrap gap-2"
        >
          {FISH_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            const count =
              category === "All"
                ? FISH_COLLECTION.length
                : FISH_COLLECTION.filter((i) => i.category === category).length;

            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(category)}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "border-teal-abyss bg-teal-abyss text-white shadow-sm"
                    : "border-border-sand bg-white text-ink hover:border-teal-mid/40 hover:bg-cream-alt"
                }`}
              >
                <span>{category}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[11px] font-mono ${
                    isActive
                      ? "bg-white/15 text-cream"
                      : "bg-cream-alt text-ink-muted"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Fish Grid */}
        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((fish) => {
            const isSelected = selectedIds.includes(fish.id);
            const whatsappHref = buildWhatsAppUrl(
              buildFishEnquiryMessage(fish.name)
            );

            return (
              <article
                key={fish.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-border-sand bg-white shadow-sm transition-shadow duration-300 hover:shadow-md"
              >
                {/* Photographic 4:3 Image Container */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-teal-abyss">
                  <Image
                    src={fish.imageSrc}
                    alt={fish.imageAlt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-teal-abyss/70 via-transparent to-black/15"
                  />

                  {/* Top Category Pill */}
                  <div className="absolute left-3.5 top-3.5 flex items-center gap-2">
                    <span className="rounded-full bg-cream/95 px-3 py-1 text-xs font-semibold text-teal-abyss shadow-sm">
                      {fish.category}
                    </span>
                  </div>

                  {/* Transparent Visual Caption */}
                  {fish.isRepresentativeVisual && (
                    <span className="absolute bottom-3 left-3.5 rounded-full border border-white/20 bg-teal-abyss/80 px-2.5 py-0.5 text-[11px] font-medium text-cream/90 backdrop-blur-sm">
                      Representative Visual
                    </span>
                  )}
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-serif text-2xl font-semibold tracking-tight text-teal-abyss">
                      {fish.name}
                    </h3>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                    {fish.shortDescription}
                  </p>

                  <p className="mt-3 text-xs font-medium text-forest">
                    {fish.careNote}
                  </p>

                  {/* Honest Availability Status */}
                  <div className="mt-4 flex items-center gap-2 rounded-xl bg-cream-alt/70 px-3 py-2 text-xs font-medium text-ink">
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 shrink-0 rounded-full bg-coral"
                    />
                    <span>{fish.availabilityLabel}</span>
                  </div>

                  {/* Actions */}
                  <div className="mt-5 flex items-center gap-2.5 pt-1">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full bg-whatsapp px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-whatsapp-hover"
                    >
                      <WhatsAppIcon className="h-4 w-4 shrink-0" />
                      <span>Enquire on WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => onToggleSelect(fish)}
                      aria-pressed={isSelected}
                      aria-label={
                        isSelected
                          ? `Remove ${fish.name} from enquiry list`
                          : `Add ${fish.name} to enquiry list`
                      }
                      className={`inline-flex min-h-[46px] shrink-0 items-center justify-center gap-1.5 rounded-full border px-3.5 py-2.5 text-xs font-semibold transition-colors ${
                        isSelected
                          ? "border-teal-abyss bg-teal-abyss text-white"
                          : "border-border-sand bg-cream text-teal-abyss hover:border-teal-mid/45 hover:bg-cream-alt"
                      }`}
                    >
                      {isSelected ? (
                        <>
                          <CheckIcon className="h-3.5 w-3.5" />
                          <span>Added</span>
                        </>
                      ) : (
                        <>
                          <PlusIcon className="h-3.5 w-3.5" />
                          <span>Add</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
