"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  buildFishEnquiryMessage,
  buildWhatsAppUrl,
  type FishItem,
} from "@/data/farmData";
import {
  CheckIcon,
  CloseIcon,
  DropletIcon,
  MinusIcon,
  PlusIcon,
  WhatsAppIcon,
} from "./Icons";

interface QuickViewModalProps {
  fish: FishItem | null;
  currentQty: number;
  onClose: () => void;
  onAddOrUpdate: (fish: FishItem, qty: number) => void;
}

export function QuickViewModal({
  fish,
  currentQty,
  onClose,
  onAddOrUpdate,
}: QuickViewModalProps) {
  const [showStudio, setShowStudio] = useState(false);
  const [draftQty, setDraftQty] = useState(1);

  useEffect(() => {
    if (!fish) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [fish, onClose]);

  if (!fish) return null;

  const qty = currentQty > 0 ? draftQty || currentQty : draftQty;
  const displayQty = Math.max(1, qty);
  const whatsappHref = buildWhatsAppUrl(
    buildFishEnquiryMessage(fish.name, displayQty)
  );

  const specs = [
    { label: "Tank Size", value: fish.careSheet.tankSize },
    { label: "Water Temp", value: fish.careSheet.temperature },
    { label: "pH & Hardness", value: fish.careSheet.phHardness },
    { label: "Temperament", value: fish.careSheet.temperament },
    { label: "Diet", value: fish.careSheet.diet },
  ];

  const activeImage =
    showStudio && fish.hasDedicatedStudioAlt
      ? fish.hoverImageSrc
      : fish.imageSrc;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/65 p-0 backdrop-blur-sm sm:items-center sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
    >
      <button
        type="button"
        aria-label="Close care sheet"
        onClick={onClose}
        className="fixed inset-0 cursor-default"
      />

      <div className="animate-modal-in relative z-10 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-[28px] border border-[var(--border-subtle)] bg-[var(--surface-card)] pb-[env(safe-area-inset-bottom)] text-[var(--text-main)] shadow-2xl sm:rounded-[30px] sm:pb-0">
        {/* Native Mobile Bottom-Sheet Handle */}
        <div
          aria-hidden="true"
          className="flex shrink-0 justify-center py-2.5 sm:hidden"
        >
          <span className="h-1 w-10 rounded-full bg-[var(--border-strong)]" />
        </div>

        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close care sheet modal"
          className="absolute right-4 top-4 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/65 text-white backdrop-blur-md transition-colors hover:bg-[#d0ff71] hover:text-[#0b0d0c]"
        >
          <CloseIcon className="h-4 w-4" />
        </button>

        <div className="grid overflow-y-auto md:grid-cols-12">
          {/* Image Column */}
          <div className="relative aspect-[4/3] w-full bg-[#0b0d0c] md:col-span-5 md:aspect-auto md:min-h-[420px]">
            <Image
              src={activeImage}
              alt={fish.imageAlt}
              fill
              quality={90}
              sizes="(max-width: 768px) 100vw, 320px"
              className="object-cover transition-opacity duration-300"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent"
            />
            <span className="absolute left-4 top-4 rounded-full bg-black/65 px-3 py-1.5 font-mono text-xs font-medium text-white backdrop-blur-md">
              {fish.category}
            </span>

            {fish.hasDedicatedStudioAlt && (
              <button
                type="button"
                onClick={() => setShowStudio((prev) => !prev)}
                className="absolute bottom-4 left-4 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/25 bg-black/70 px-4 py-2 font-mono text-xs font-medium text-white backdrop-blur-md transition-colors hover:border-[#d0ff71] hover:bg-[#d0ff71] hover:text-[#0b0d0c]"
              >
                <span>{showStudio ? "Habitat View" : "Studio View"}</span>
              </button>
            )}
          </div>

          {/* Care Sheet Content */}
          <div className="flex flex-col p-6 sm:p-7 md:col-span-7">
            <p className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-[var(--text-muted)]">
              <DropletIcon className="h-3.5 w-3.5" />
              <span>Quick-View Care Sheet · {fish.index}</span>
            </p>

            <h2
              id="quick-view-title"
              className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-[var(--text-main)] sm:text-3xl"
            >
              {fish.name}
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
              {fish.shortDescription}
            </p>

            {/* Parameters Grid */}
            <dl className="mt-5 divide-y divide-[var(--border-subtle)] rounded-2xl border border-[var(--border-subtle)] bg-[var(--page-bg)] px-4">
              {specs.map((spec) => (
                <div
                  key={spec.label}
                  className="grid grid-cols-1 gap-0.5 py-2.5 sm:grid-cols-12 sm:items-baseline sm:gap-3"
                >
                  <dt className="font-mono text-xs text-[var(--text-muted)] sm:col-span-4">
                    {spec.label}
                  </dt>
                  <dd className="text-sm font-medium text-[var(--text-main)] sm:col-span-8">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mt-4 rounded-xl bg-[var(--surface-muted)] px-3.5 py-2.5 text-xs leading-relaxed text-[var(--text-main)]">
              <strong>Farm tip:</strong> {fish.careSheet.tip}
            </p>

            {/* Quantity Stepper & Actions */}
            <div className="mt-6 flex flex-col gap-3">
              <div className="flex items-center justify-between rounded-full border border-[var(--border-subtle)] bg-[var(--page-bg)] px-3 py-1">
                <span className="pl-2 font-mono text-xs text-[var(--text-muted)]">
                  Qty / Pairs
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setDraftQty((q) => Math.max(1, q - 1))}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[var(--text-main)] transition-colors hover:bg-[var(--surface-muted)]"
                  >
                    <MinusIcon className="h-4 w-4" />
                  </button>
                  <span className="min-w-8 text-center font-mono text-sm font-semibold text-[var(--text-main)]">
                    {displayQty}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setDraftQty((q) => Math.min(99, q + 1))}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[var(--text-main)] transition-colors hover:bg-[var(--surface-muted)]"
                  >
                    <PlusIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-2.5 sm:flex-row">
                <button
                  type="button"
                  onClick={() => {
                    onAddOrUpdate(fish, displayQty);
                    onClose();
                  }}
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full bg-[#d0ff71] px-5 py-2.5 text-sm font-semibold text-[#0b0d0c] transition-colors hover:bg-[#befa45]"
                >
                  {currentQty > 0 ? (
                    <>
                      <CheckIcon className="h-4 w-4" />
                      <span>Update List (×{displayQty})</span>
                    </>
                  ) : (
                    <>
                      <PlusIcon className="h-4 w-4" />
                      <span>Add to Enquiry List</span>
                    </>
                  )}
                </button>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full bg-[#0b0d0c] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-neutral-800 dark:border dark:border-white/20 dark:bg-white/10 dark:hover:bg-white/20"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Enquire Now</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
