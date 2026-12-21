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
import {
  ArrowUpRightIcon,
  CheckIcon,
  PlusIcon,
  WhatsAppIcon,
} from "./Icons";
import { CornerFillet, Reveal } from "./ShapeUI";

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
        {/* Tight Balanced Heading Row */}
        <Reveal>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)] sm:text-[11px]">
                Explore the Collection
              </p>
              <h2 className="mt-2 text-[clamp(2rem,4.5vw,3.9rem)] font-medium leading-[1.0] tracking-[-0.04em] text-[var(--text-main)]">
                Ornamental Fish &amp;{" "}
                <span className="font-serif italic font-normal">
                  Live Feeds
                </span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                Live farm batches change each week — confirm exact strains,
                pricing, and current batch videos directly on WhatsApp.
              </p>
            </div>

            <p className="font-mono text-[11px] text-[var(--text-muted)] sm:text-xs">
              {filteredItems.length}{" "}
              {filteredItems.length === 1 ? "variety" : "varieties"} ·
              Representative visuals
            </p>
          </div>
        </Reveal>

        {/* Edge-to-Edge Swipeable Filter Bar on Mobile */}
        <div
          role="group"
          aria-label="Filter fish collection by category"
          className="no-scrollbar -mx-4 mt-7 flex items-center gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:mt-8 sm:flex-wrap sm:overflow-visible sm:px-0"
        >
          {FISH_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;

            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => onChangeCategory(category)}
                className={`min-h-[40px] shrink-0 rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-250 ease-shape sm:min-h-[42px] sm:px-4 sm:py-2 sm:text-sm ${
                  isActive
                    ? "border-[#0b0d0c] bg-[#0b0d0c] text-white dark:border-[#d0ff71] dark:bg-[#d0ff71] dark:text-[#0b0d0c]"
                    : "border-[var(--border-subtle)] bg-transparent text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text-main)]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Balanced Uniform Gallery Grid */}
        <div
          key={activeCategory}
          className="mt-8 grid grid-cols-1 gap-x-6 gap-y-9 sm:mt-10 sm:gap-x-8 sm:gap-y-11 md:grid-cols-2 lg:grid-cols-3"
        >
          {filteredItems.map((fish, idx) => {
            const isSelected = selectedIds.includes(fish.id);
            const whatsappHref = buildWhatsAppUrl(
              buildFishEnquiryMessage(fish.name)
            );

            return (
              <article
                key={fish.id}
                style={{ animationDelay: `${idx * 55}ms` }}
                className="animate-card-in group flex flex-col"
              >
                {/* Clean Image Frame — Minimal Corner Cutouts Only */}
                <div
                  data-cursor={
                    fish.hasDedicatedStudioAlt ? "STUDIO VIEW" : "ENQUIRE"
                  }
                  className="relative aspect-[4/3] w-full overflow-hidden rounded-[26px] bg-[#0b0d0c]"
                >
                  {/* Base Layer */}
                  <Image
                    src={fish.imageSrc}
                    alt={fish.imageAlt}
                    fill
                    quality={90}
                    loading={idx < 3 ? "eager" : "lazy"}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="dual-wipe-base object-cover"
                  />

                  {/* Secondary Layer: Curtain-Wiped Studio Portrait */}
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

                  {/* Single Minimal Top-Left Category Cutout */}
                  <div className="absolute left-0 top-0 z-10">
                    <div className="relative rounded-br-[20px] bg-[var(--surface-bg)] pb-2 pl-4 pr-3.5 pt-2 transition-colors duration-450">
                      <span className="text-xs font-medium text-[var(--text-main)]">
                        {fish.category}
                      </span>
                      <CornerFillet
                        size={18}
                        className="absolute -right-[18px] top-0"
                      />
                      <CornerFillet
                        size={18}
                        className="absolute -bottom-[18px] left-0"
                      />
                    </div>
                  </div>

                  {/* Bottom-Right Quick Arrow Cutout */}
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Quick WhatsApp enquiry for ${fish.name}`}
                    className="absolute bottom-0 right-0 z-10"
                  >
                    <div className="relative rounded-tl-[22px] bg-[var(--surface-bg)] pb-1.5 pl-2.5 pr-1.5 pt-2.5 transition-colors duration-450">
                      <CornerFillet
                        size={18}
                        className="absolute -top-[18px] right-0 rotate-180"
                      />
                      <CornerFillet
                        size={18}
                        className="absolute -left-[18px] bottom-0 rotate-180"
                      />
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--surface-muted)] text-[var(--text-main)] transition-all duration-400 ease-shape group-hover:rotate-45 group-hover:bg-[#d0ff71] group-hover:text-[#0b0d0c]">
                        <ArrowUpRightIcon className="h-4 w-4" />
                      </span>
                    </div>
                  </a>
                </div>

                {/* Open, Unboxed Editorial Card Copy */}
                <div className="flex flex-1 flex-col pt-5">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-xl font-medium tracking-[-0.025em] text-[var(--text-main)] sm:text-2xl">
                      {fish.name}
                    </h3>
                    <span className="shrink-0 font-mono text-[11px] text-[var(--text-muted)]">
                      {fish.index}
                    </span>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                    {fish.shortDescription}
                  </p>

                  <p className="mt-3 text-xs text-[var(--text-muted)]">
                    {fish.careNote} · {fish.availabilityLabel}
                  </p>

                  <div className="mt-auto flex items-center gap-2.5 pt-5">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-[#0b0d0c] px-4 py-2 text-sm font-medium text-white transition-colors duration-250 hover:bg-[#d0ff71] hover:text-[#0b0d0c] dark:bg-[#d0ff71] dark:text-[#0b0d0c] dark:hover:bg-[#befa45]"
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
                          : "border-[var(--border-subtle)] bg-transparent text-[var(--text-main)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-muted)]"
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
                          <span>List</span>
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
