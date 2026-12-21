"use client";

import { useEffect, useState } from "react";
import { buildWhatsAppUrl, type FishItem } from "@/data/farmData";
import { CloseIcon, ListBucketIcon, WhatsAppIcon } from "./Icons";

interface EnquiryDrawerProps {
  selectedItems: FishItem[];
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  onRemoveItem: (id: string) => void;
  onClearAll: () => void;
}

export function EnquiryDrawer({
  selectedItems,
  isOpen,
  onOpen,
  onClose,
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

  const fishNamesList = selectedItems.map((item) => `• ${item.name}`).join("\n");
  const locationLine = city.trim()
    ? `\n\nDelivery Location: ${city.trim()}`
    : "";

  const combinedMessage = `Hello Midhula Farm Hut, I am interested in checking current availability, price and delivery details for:\n${fishNamesList}${locationLine}`;
  const whatsappUrl = buildWhatsAppUrl(combinedMessage);

  return (
    <>
      {/* Floating Obsidian Summary Pill Bar */}
      {selectedItems.length > 0 && !isOpen && (
        <div className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 z-40 w-[calc(100%-1.5rem)] max-w-md -translate-x-1/2 sm:max-w-xl">
          <div className="flex items-center justify-between gap-2 rounded-full border border-white/15 bg-[#0b0d0c]/95 px-2.5 py-2 text-white shadow-[0_24px_60px_-15px_rgba(0,0,0,0.5)] backdrop-blur-xl sm:gap-3 sm:px-3">
            <button
              type="button"
              onClick={onOpen}
              className="flex min-h-[40px] min-w-0 items-center gap-2.5 pl-0.5 text-left text-xs font-medium sm:gap-3 sm:pl-1 sm:text-sm"
            >
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#d0ff71] font-mono text-xs font-bold text-[#0b0d0c]">
                {selectedItems.length}
              </span>
              <span className="truncate">
                {selectedItems.length === 1
                  ? `${selectedItems[0].name}`
                  : `${selectedItems.length} varieties selected`}
              </span>
            </button>

            <button
              type="button"
              onClick={onOpen}
              className="min-h-[38px] shrink-0 rounded-full bg-[#d0ff71] px-3.5 py-1.5 text-xs font-semibold text-[#0b0d0c] transition-colors hover:bg-[#befa45] sm:min-h-[40px] sm:px-4 sm:py-2 sm:text-sm"
            >
              Send
            </button>
          </div>
        </div>
      )}

      {/* Slide-over Drawer */}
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

          <div className="animate-drawer-in flex h-full w-full max-w-md flex-col bg-[var(--surface-bg)] text-[var(--text-main)] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-6 py-5">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#d0ff71] text-[#0b0d0c]">
                  <ListBucketIcon className="h-4 w-4" />
                </span>
                <h2
                  id="enquiry-drawer-title"
                  className="text-xl font-medium tracking-[-0.03em]"
                >
                  Your WhatsApp Enquiry List
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close enquiry drawer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-main)] transition-colors hover:bg-[#d0ff71] hover:text-[#0b0d0c]"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {selectedItems.length === 0 ? (
                <p className="text-sm text-[var(--text-muted)]">
                  No varieties added yet. Tap &ldquo;Add&rdquo; on any fish or
                  live feed card to include multiple items in one WhatsApp
                  message.
                </p>
              ) : (
                <>
                  <p className="text-sm text-[var(--text-muted)]">
                    Send one combined message to check current batch
                    availability, pricing, and courier options.
                  </p>

                  <ul className="mt-4 space-y-2.5">
                    {selectedItems.map((item) => (
                      <li
                        key={item.id}
                        className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] px-4 py-3.5"
                      >
                        <div>
                          <p className="font-medium tracking-[-0.015em] text-[var(--text-main)]">
                            {item.name}
                          </p>
                          <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                            {item.category}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="rounded-full bg-[var(--surface-muted)] px-3 py-1.5 text-xs font-medium text-[var(--text-main)] transition-colors hover:bg-[#0b0d0c] hover:text-white dark:hover:bg-[#d0ff71] dark:hover:text-[#0b0d0c]"
                        >
                          Remove
                        </button>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6">
                    <label
                      htmlFor="enquiry-city-input"
                      className="block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]"
                    >
                      Your City / Pin Code (Optional)
                    </label>
                    <input
                      id="enquiry-city-input"
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="e.g. Kochi, Kerala or Bengaluru 560001"
                      className="mt-2 w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] px-4 py-3 text-sm text-[var(--text-main)] placeholder:text-[var(--text-muted)]/60 focus:border-[#d0ff71] focus:outline-none"
                    />
                  </div>
                </>
              )}
            </div>

            {selectedItems.length > 0 && (
              <div className="space-y-3 border-t border-[var(--border-subtle)] bg-[var(--surface-muted)]/60 p-6">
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
                  className="w-full py-2 text-center text-xs font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text-main)]"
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
