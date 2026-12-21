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
      className="scroll-mt-24 px-3 py-14 sm:px-5 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Editorial Heading Row */}
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                (02) — Explore the Collection
              </p>
              <h2 className="mt-2.5 text-[clamp(2.25rem,4.8vw,4.5rem)] font-medium leading-[0.96] tracking-[-0.04em] text-[var(--text-main)]">
                Ornamental Fish &amp;{" "}
                <span className="font-serif italic font-normal">
                  Live Feeds
                </span>
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-muted)]">
                Because live farm batches change each week, we confirm exact
                strains, pricing, and fresh tank videos directly with you on
                WhatsApp before you order. Hover any card for our studio
                transition view.
              </p>
            </div>

            <div className="flex flex-col items-start gap-1 lg:items-end">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-card)] px-4 py-2 font-mono text-xs text-[var(--text-main)]">
                <span className="h-2 w-2 rounded-full bg-[#d0ff71] ring-1 ring-black/20" />
                <span>
                  Showing <strong>{filteredItems.length}</strong>{" "}
                  {filteredItems.length === 1 ? "variety" : "varieties"}
                </span>
              </span>
              <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                Representative species visuals · Enquire for live batch photos
              </span>
            </div>
          </div>
        </Reveal>

        {/* Sleek Agency Filter Pill Bar */}
        <div
          role="group"
          aria-label="Filter fish collection by category"
          className="no-scrollbar mt-9 flex items-center gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:overflow-visible"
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
                onClick={() => onChangeCategory(category)}
                className={`inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all duration-300 ease-shape ${
                  isActive
                    ? "border-[#0b0d0c] bg-[#0b0d0c] text-white dark:border-[#d0ff71] dark:bg-[#d0ff71] dark:text-[#0b0d0c]"
                    : "border-[var(--border-subtle)] bg-[var(--surface-card)] text-[var(--text-main)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-muted)]"
                }`}
              >
                <span>{category}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                    isActive
                      ? "bg-[#d0ff71] text-[#0b0d0c] dark:bg-[#0b0d0c] dark:text-[#d0ff71]"
                      : "bg-[var(--surface-muted)] text-[var(--text-muted)]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* MadeByShape Case-Study Bento Grid with Dual-Image Curtain Hover Wipe */}
        <div
          key={activeCategory}
          className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {filteredItems.map((fish, idx) => {
            const isSelected = selectedIds.includes(fish.id);
            const whatsappHref = buildWhatsAppUrl(
              buildFishEnquiryMessage(fish.name)
            );
            const isSpanTwo =
              activeCategory === "All" && (idx === 0 || idx === 7);

            return (
              <article
                key={fish.id}
                style={{ animationDelay: `${idx * 65}ms` }}
                className={`animate-card-in group relative flex flex-col overflow-hidden rounded-[28px] border border-[var(--border-subtle)] bg-[var(--surface-card)] transition-all duration-500 ease-shape hover:border-[var(--border-strong)] hover:shadow-[0_24px_60px_-25px_rgba(0,0,0,0.22)] ${
                  isSpanTwo ? "lg:col-span-2" : ""
                }`}
              >
                {/* Dual-Layer Transition Image Container */}
                <div
                  data-cursor={
                    fish.hasDedicatedStudioAlt ? "STUDIO VIEW" : "ENQUIRE ↗"
                  }
                  className={`relative w-full overflow-hidden bg-[#0b0d0c] ${
                    isSpanTwo ? "aspect-[16/10] lg:aspect-[16/9]" : "aspect-[4/3]"
                  }`}
                >
                  {/* Base Layer: Natural Planted Habitat */}
                  <Image
                    src={fish.imageSrc}
                    alt={fish.imageAlt}
                    fill
                    loading={idx < 3 ? "eager" : "lazy"}
                    sizes={
                      isSpanTwo
                        ? "(max-width: 1024px) 100vw, 66vw"
                        : "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    }
                    className="dual-wipe-base object-cover"
                  />

                  {/* Secondary Layer: Curtain-Wiped Studio Macro Reveal on Hover */}
                  <div
                    aria-hidden="true"
                    className="dual-wipe-overlay absolute inset-0 overflow-hidden bg-[#0b0d0c]"
                  >
                    <Image
                      src={fish.hoverImageSrc}
                      alt=""
                      fill
                      loading="lazy"
                      sizes={
                        isSpanTwo
                          ? "(max-width: 1024px) 100vw, 66vw"
                          : "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      }
                      className={`object-cover ${
                        fish.hasDedicatedStudioAlt
                          ? "brightness-105 contrast-[1.06]"
                          : "scale-[1.24] brightness-[1.04] contrast-[1.22] saturate-[1.22]"
                      }`}
                    />
                    <div
                      className={`absolute inset-0 ${
                        fish.hasDedicatedStudioAlt
                          ? "bg-gradient-to-t from-black/55 via-transparent to-black/20"
                          : "bg-[radial-gradient(ellipse_at_center,transparent_38%,rgba(11,13,12,0.82)_100%)]"
                      }`}
                    />
                  </div>

                  {/* Leading Acid-Lime Edge Sweep */}
                  <div
                    aria-hidden="true"
                    className="dual-wipe-line pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-[#d0ff71] shadow-[0_0_16px_rgba(208,255,113,0.9)]"
                  />

                  {/* Top-Left Concave Inverted Corner Cutout — Category + Index */}
                  <div className="absolute left-0 top-0 z-10">
                    <div className="relative flex items-center gap-2 rounded-br-[22px] bg-[var(--surface-card)] pb-2.5 pl-4 pr-3.5 pt-2.5 transition-colors duration-450">
                      <span className="font-mono text-[10px] font-semibold text-[var(--text-muted)]">
                        {fish.index}
                      </span>
                      <span className="h-1 w-1 rounded-full bg-[var(--border-strong)]" />
                      <span className="text-xs font-semibold text-[var(--text-main)]">
                        {fish.category}
                      </span>
                      <CornerFillet
                        size={20}
                        fill="var(--surface-card)"
                        className="absolute -right-[20px] top-0"
                      />
                      <CornerFillet
                        size={20}
                        fill="var(--surface-card)"
                        className="absolute -bottom-[20px] left-0"
                      />
                    </div>
                  </div>

                  {/* Subtle Representative / Studio indicator */}
                  <div className="absolute bottom-3 left-3.5 z-10 flex items-center gap-2">
                    <span className="rounded-full border border-white/15 bg-black/60 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-white/90 backdrop-blur-md">
                      {fish.hasDedicatedStudioAlt
                        ? "Hover · Studio Macro"
                        : "Representative Visual"}
                    </span>
                  </div>

                  {/* Bottom-Right Concave Inverted Corner Cutout — Quick Arrow */}
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Quick WhatsApp enquiry for ${fish.name}`}
                    className="absolute bottom-0 right-0 z-10"
                  >
                    <div className="relative flex items-center justify-center rounded-tl-[24px] bg-[var(--surface-card)] pb-2 pl-3 pr-2 pt-3 transition-colors duration-450">
                      <CornerFillet
                        size={20}
                        fill="var(--surface-card)"
                        className="absolute -top-[20px] right-0 rotate-180"
                      />
                      <CornerFillet
                        size={20}
                        fill="var(--surface-card)"
                        className="absolute -left-[20px] bottom-0 rotate-180"
                      />
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--surface-muted)] text-[var(--text-main)] transition-all duration-500 ease-shape group-hover:rotate-45 group-hover:bg-[#d0ff71] group-hover:text-[#0b0d0c]">
                        <ArrowUpRightIcon className="h-4 w-4" />
                      </span>
                    </div>
                  </a>
                </div>

                {/* Editorial Body */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-2xl font-medium tracking-[-0.03em] text-[var(--text-main)] sm:text-[26px]">
                      {fish.name}
                    </h3>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                    {fish.shortDescription}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[var(--surface-muted)] px-3 py-1 text-[11px] font-medium text-[var(--text-main)]">
                      {fish.careNote}
                    </span>
                  </div>

                  {/* Availability Row */}
                  <div className="mt-4 flex items-center gap-2 border-t border-[var(--border-subtle)] pt-4 text-xs text-[var(--text-muted)]">
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 shrink-0 rounded-full bg-[#d0ff71] ring-1 ring-black/25"
                    />
                    <span>{fish.availabilityLabel}</span>
                  </div>

                  {/* Actions */}
                  <div className="mt-5 flex items-center gap-2.5">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/btn inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full bg-[#0b0d0c] px-4 py-2.5 text-sm font-semibold text-white transition-all duration-300 ease-shape hover:bg-[#d0ff71] hover:text-[#0b0d0c] dark:bg-[#d0ff71] dark:text-[#0b0d0c] dark:hover:bg-[#befa45]"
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
                      className={`inline-flex min-h-[46px] shrink-0 items-center justify-center gap-1.5 rounded-full border px-4 py-2.5 text-xs font-semibold transition-all duration-300 ease-shape ${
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
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
