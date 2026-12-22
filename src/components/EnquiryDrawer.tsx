"use client";

import { useEffect, useState } from "react";
import { buildWhatsAppUrl, type FishItem } from "@/data/farmData";
import {
  CloseIcon,
  ListBucketIcon,
  MinusIcon,
  PlusIcon,
  WhatsAppIcon,
} from "./Icons";

export interface SelectedEnquiryItem {
  fish: FishItem;
  qty: number;
}

interface EnquiryDrawerProps {
  selectedItems: SelectedEnquiryItem[];
  totalCount: number;
  isOpen: boolean;
  toastDismissed: boolean;
  onDismissToast: () => void;
  onOpen: () => void;
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearAll: () => void;
}

export function EnquiryDrawer({
  selectedItems,
  totalCount,
  isOpen,
  toastDismissed,
  onDismissToast,
  onOpen,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearAll,
}: EnquiryDrawerProps) {
  const [city, setCity] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (selectedItems.length === 0 && !isOpen) {
    return null;
  }

  const fishNamesList = selectedItems
    .map((entry) => `• ${entry.fish.name} × ${entry.qty}`)
    .join("\n");
  const locationLine = city.trim()
    ? `\n\nDelivery City / PIN: ${city.trim()}`
    : "";

  const combinedMessage = `Hello Midhula Farm Hut, I am interested in checking current availability, price and delivery details for:\n${fishNamesList}${locationLine}`;
  const whatsappUrl = buildWhatsAppUrl(combinedMessage);

  const summaryLabel =
    selectedItems.length === 1
      ? selectedItems[0].qty > 1
        ? `${selectedItems[0].fish.name} × ${selectedItems[0].qty}`
        : selectedItems[0].fish.name
      : `${selectedItems.length} varieties (${totalCount} total)`;

  return (
    <>
      {/* Corner-Docked High-Contrast Floating Enquiry Toast */}
      {selectedItems.length > 0 && !isOpen && !toastDismissed && (
        <div
          role="status"
          aria-live="polite"
          className="fixed inset-x-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 sm:inset-x-auto sm:bottom-5 sm:right-5 sm:w-auto sm:min-w-[320px] sm:max-w-[400px]"
        >
          <div className="flex items-center justify-between gap-2 rounded-full bg-neutral-900/95 p-1.5 pl-2 text-white shadow-2xl ring-1 ring-white/15 backdrop-blur-md">
            <button
              type="button"
              onClick={onOpen}
              className="flex min-h-[44px] min-w-0 flex-1 items-center gap-2.5 text-left text-sm font-medium"
            >
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#d0ff71] font-mono text-xs font-bold text-[#0b0d0c]">
                {totalCount}
              </span>
              <span className="truncate">{summaryLabel}</span>
            </button>

            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={onOpen}
                className="min-h-[44px] rounded-full bg-[#d0ff71] px-4 py-2 text-xs font-semibold text-[#0b0d0c] transition-colors hover:bg-[#befa45]"
              >
                Open List
              </button>
              <button
                type="button"
                onClick={onDismissToast}
                aria-label="Dismiss enquiry toast"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full text-white/75 transition-colors hover:bg-white/10 hover:text-white"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Slide-over Order Builder Drawer */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-drawer-title"
        >
          <button
            type="button"
            aria-label="Close enquiry drawer overlay"
            onClick={onClose}
            className="flex-1 cursor-default"
          />

          <div className="animate-drawer-in flex h-full w-full max-w-md flex-col bg-[var(--page-bg)] text-[var(--text-main)] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-6 py-5">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#d0ff71] text-[#0b0d0c]">
                  <ListBucketIcon className="h-4 w-4" />
                </span>
                <div>
                  <h2
                    id="enquiry-drawer-title"
                    className="text-lg font-semibold tracking-[-0.025em]"
                  >
                    WhatsApp Order Builder
                  </h2>
                  <p className="font-mono text-xs text-[var(--text-muted)]">
                    {selectedItems.length}{" "}
                    {selectedItems.length === 1 ? "variety" : "varieties"} ·{" "}
                    {totalCount} total
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close enquiry drawer"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-main)] transition-colors hover:bg-[#d0ff71] hover:text-[#0b0d0c]"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {selectedItems.length === 0 ? (
                <p className="text-sm text-[var(--text-muted)]">
                  No varieties added yet. Tap &ldquo;List&rdquo; on any fish or
                  live feed card to build a combined WhatsApp enquiry.
                </p>
              ) : (
                <>
                  <p className="text-sm text-[var(--text-muted)]">
                    Adjust quantities or pairs below and send one combined
                    enquiry message to confirm live stock &amp; courier rates.
                  </p>

                  <ul className="mt-4 space-y-3">
                    {selectedItems.map(({ fish, qty }) => (
                      <li
                        key={fish.id}
                        className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-4"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p className="font-semibold tracking-[-0.015em] text-[var(--text-main)]">
                              {fish.name}
                            </p>
                            <p className="font-mono text-xs text-[var(--text-muted)]">
                              {fish.category}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(fish.id)}
                            aria-label={`Remove ${fish.name}`}
                            className="inline-flex min-h-[44px] items-center rounded-full px-3 text-xs font-medium text-[var(--text-muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--text-main)]"
                          >
                            Remove
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3">
                          <span className="font-mono text-xs text-[var(--text-muted)]">
                            Quantity / Pairs
                          </span>
                          <div className="flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--page-bg)] p-0.5">
                            <button
                              type="button"
                              aria-label={`Decrease quantity for ${fish.name}`}
                              onClick={() => onUpdateQty(fish.id, -1)}
                              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[var(--text-main)] transition-colors hover:bg-[var(--surface-muted)]"
                            >
                              <MinusIcon className="h-3.5 w-3.5" />
                            </button>
                            <span className="min-w-8 text-center font-mono text-sm font-semibold">
                              {qty}
                            </span>
                            <button
                              type="button"
                              aria-label={`Increase quantity for ${fish.name}`}
                              onClick={() => onUpdateQty(fish.id, 1)}
                              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[var(--text-main)] transition-colors hover:bg-[var(--surface-muted)]"
                            >
                              <PlusIcon className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6">
                    <label
                      htmlFor="enquiry-city-input"
                      className="block font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]"
                    >
                      Your City / PIN Code (Optional)
                    </label>
                    <input
                      id="enquiry-city-input"
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="e.g. Kochi, Kerala or Bengaluru 560001"
                      className="mt-2 min-h-[48px] w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] px-4 py-3 text-sm text-[var(--text-main)] placeholder:text-[var(--text-muted)]/70 focus:border-[#d0ff71] focus:outline-none"
                    />
                  </div>
                </>
              )}
            </div>

            {selectedItems.length > 0 && (
              <div className="space-y-2.5 border-t border-[var(--border-subtle)] bg-[var(--surface-muted)]/60 p-5 sm:p-6">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#d0ff71] px-5 py-3 text-sm font-semibold text-[#0b0d0c] transition-colors hover:bg-[#befa45]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Send Enquiry on WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={onClearAll}
                  className="min-h-[44px] w-full rounded-full text-center text-xs font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text-main)]"
                >
                  Clear list
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
