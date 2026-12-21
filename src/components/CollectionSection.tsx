"use client";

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
import { Reveal } from "./ShapeUI";

interface CollectionSectionProps {
  selectedIds: string[];
  activeCategory: FishCategory;
  onChangeCategory: (category: FishCategory) => void;
  onToggleSelect: (fish: FishItem) => void;
}

export function CollectionSection({
  selectedIds,
  activeCategory,
  onChangeCategory,
  onToggleSelect,
}: CollectionSectionProps) {
  const filteredItems =
    activeCategory === "All"
      ? FISH_COLLECTION
      : FISH_COLLECTION.filter((item) => item.category === activeCategory);

  return (
    <section
      id="collection"
      className="scroll-mt-20 px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
    >
      <div className="mx-auto max-w-[1380px]">
        {/* Clean Aligned Header */}
        <Reveal>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)] sm:text-[11px]">
                Our Store · Ornamental Collection
              </p>
              <h2 className="mt-2 text-[clamp(2rem,4.5vw,3.8rem)] font-medium leading-[1.0] tracking-[-0.04em] text-[var(--text-main)]">
                Ornamental Fish &amp;{" "}
                <span className="font-serif italic font-normal">
                  Live Feeds
                </span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                Weekly farm-bred batches confirmed directly on WhatsApp with
                fresh photos, pricing, and courier options.
              </p>
            </div>

            <div className="flex items-center gap-3 self-start lg:self-end">
              <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--surface-card)] px-3.5 py-1.5 font-mono text-[11px] font-medium text-[var(--text-main)]">
                {filteredItems.length}{" "}
                {filteredItems.length === 1 ? "item" : "items"}
              </span>
              {activeCategory !== "All" && (
                <button
                  type="button"
                  onClick={() => onChangeCategory("All")}
                  className="font-mono text-[11px] font-medium text-[var(--text-muted)] underline underline-offset-4 hover:text-[var(--text-main)]"
                >
                  Show all
                </button>
              )}
            </div>
          </div>
        </Reveal>

        {/* Anchored Filter Bar with Hairline Divider */}
        <div
          role="group"
          aria-label="Filter fish collection by category"
          className="no-scrollbar -mx-4 mt-7 flex items-center gap-2 overflow-x-auto border-b border-[var(--border-subtle)] px-4 pb-5 sm:mx-0 sm:mt-8 sm:flex-wrap sm:overflow-visible sm:px-0"
        >
          {FISH_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;

            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => onChangeCategory(category)}
                className={`min-h-[40px] shrink-0 rounded-full border px-4 py-1.5 text-[13px] font-medium transition-colors duration-250 ease-shape sm:text-sm ${
                  isActive
                    ? "border-[#0b0d0c] bg-[#0b0d0c] text-white dark:border-[#d0ff71] dark:bg-[#d0ff71] dark:text-[#0b0d0c]"
                    : "border-[var(--border-subtle)] bg-[var(--surface-card)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text-main)]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Clean Structured Store Product Grid — Exact Baseline Alignment */}
        <div
          key={activeCategory}
          className="mt-8 grid grid-cols-1 gap-6 sm:gap-7 md:grid-cols-2 lg:grid-cols-3"
        >
          {filteredItems.map((fish, idx) => {
            const isSelected = selectedIds.includes(fish.id);
            const whatsappHref = buildWhatsAppUrl(
              buildFishEnquiryMessage(fish.name)
            );

            return (
              <article
                key={fish.id}
                style={{ animationDelay: `${idx * 50}ms` }}
                className="animate-card-in group flex h-full flex-col rounded-[26px] border border-[var(--border-subtle)] bg-[var(--surface-card)] p-3 transition-all duration-350 ease-shape hover:border-[var(--border-strong)] hover:shadow-[0_20px_50px_-24px_rgba(0,0,0,0.2)]"
              >
                {/* Inset Rounded Photo with Dual-Layer Curtain Wipe */}
                <div
                  data-cursor={
                    fish.hasDedicatedStudioAlt ? "STUDIO VIEW" : "ENQUIRE"
                  }
                  className="relative aspect-[4/3] w-full overflow-hidden rounded-[18px] bg-[#0b0d0c]"
                >
                  <Image
                    src={fish.imageSrc}
                    alt={fish.imageAlt}
                    fill
                    quality={90}
                    loading={idx < 3 ? "eager" : "lazy"}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="dual-wipe-base object-cover"
                  />

                  <div
                    aria-hidden="true"
                    className="dual-wipe-overlay absolute inset-0 overflow-hidden bg-[#0b0d0c]"
                  >
                    <Image
                      src={fish.hoverImageSrc}
                      alt=""
                      fill
                      quality={90}
                      loading="lazy"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className={`object-cover ${
                        fish.hasDedicatedStudioAlt
                          ? "brightness-105 contrast-[1.05]"
                          : "scale-[1.18] contrast-[1.16] saturate-[1.18]"
                      }`}
                    />
                  </div>

                  {/* Leading Acid-Lime Edge Line */}
                  <div
                    aria-hidden="true"
                    className="dual-wipe-line pointer-events-none absolute inset-x-0 h-[3px] bg-[#d0ff71] shadow-[0_0_12px_rgba(208,255,113,0.85)]"
                  />

                  {/* Clean Floating Glass Badges */}
                  <div className="absolute left-3 right-3 top-3 z-10 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-black/60 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                      {fish.category}
                    </span>
                    <span className="rounded-full bg-black/50 px-2.5 py-1 font-mono text-[10px] font-medium text-white/90 backdrop-blur-md">
                      {fish.index}
                    </span>
                  </div>
                </div>

                {/* Structured Aligned Product Details */}
                <div className="flex flex-1 flex-col px-2.5 pb-2 pt-4">
                  <h3 className="text-[19px] font-semibold leading-snug tracking-[-0.025em] text-[var(--text-main)] sm:text-xl">
                    {fish.name}
                  </h3>

                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[var(--text-muted)]">
                    {fish.shortDescription}
                  </p>

                  <p className="mt-3 text-xs font-medium text-[var(--text-main)]/75">
                    {fish.careNote}
                  </p>

                  {/* Pinned Baseline Footer */}
                  <div className="mt-auto pt-4">
                    <div className="flex items-center gap-2 border-t border-[var(--border-subtle)] pb-3.5 pt-3.5 text-[11px] text-[var(--text-muted)]">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#68d94b]"
                      />
                      <span className="truncate">{fish.availabilityLabel}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-[#0b0d0c] px-4 py-2 text-sm font-semibold text-white transition-colors duration-250 hover:bg-[#d0ff71] hover:text-[#0b0d0c] dark:bg-[#d0ff71] dark:text-[#0b0d0c] dark:hover:bg-[#befa45]"
                      >
                        <WhatsAppIcon className="h-4 w-4 shrink-0" />
                        <span>Enquire</span>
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
                        className={`inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition-colors duration-250 ${
                          isSelected
                            ? "border-[#d0ff71] bg-[#d0ff71] text-[#0b0d0c]"
                            : "border-[var(--border-subtle)] bg-[var(--surface-muted)]/60 text-[var(--text-main)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-muted)]"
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
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
