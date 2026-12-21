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
      if (event.key === "Escape") {
        onClose();
      }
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
      {/* Floating Summary Bar when items are selected and drawer is closed */}
      {selectedItems.length > 0 && !isOpen && (
        <div className="fixed bottom-4 left-1/2 z-40 w-[calc(100%-2rem)] max-w-xl -translate-x-1/2">
          <div className="flex items-center justify-between gap-3 rounded-full border border-white/15 bg-teal-abyss/95 px-4 py-2.5 text-white shadow-2xl backdrop-blur-md">
            <button
              type="button"
              onClick={onOpen}
              className="flex min-h-[40px] items-center gap-2.5 text-left text-sm font-medium"
            >
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-coral text-xs font-bold text-white">
                {selectedItems.length}
              </span>
              <span>
                {selectedItems.length === 1
                  ? `${selectedItems[0].name} in list`
                  : `${selectedItems.length} varieties in Enquiry List`}
              </span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onOpen}
                className="min-h-[40px] rounded-full bg-whatsapp px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-whatsapp-hover sm:text-sm"
              >
                Review &amp; Send
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Slide-over Drawer */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-xs"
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

          <div className="flex h-full w-full max-w-md flex-col bg-cream text-ink shadow-2xl">
            <div className="flex items-center justify-between border-b border-border-sand px-6 py-5">
              <div className="flex items-center gap-2.5">
                <ListBucketIcon className="h-5 w-5 text-coral" />
                <h2
                  id="enquiry-drawer-title"
                  className="font-serif text-xl font-semibold text-teal-abyss"
                >
                  Your WhatsApp Enquiry List
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close enquiry drawer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-sand text-ink hover:bg-cream-alt"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {selectedItems.length === 0 ? (
                <p className="text-sm text-ink-muted">
                  No varieties added yet. Tap &ldquo;Add&rdquo; on any fish or
                  live feed card to include multiple items in one WhatsApp
                  message.
                </p>
              ) : (
                <>
                  <p className="text-sm text-ink-muted">
                    Send one combined message to check current batch
                    availability, pricing, and courier options.
                  </p>

                  <ul className="mt-4 space-y-2.5">
                    {selectedItems.map((item) => (
                      <li
                        key={item.id}
                        className="flex items-center justify-between gap-3 rounded-2xl border border-border-sand bg-white px-4 py-3"
                      >
                        <div>
                          <p className="font-medium text-teal-abyss">
                            {item.name}
                          </p>
                          <p className="text-xs text-ink-muted">
                            {item.category}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="rounded-full px-3 py-1.5 text-xs font-medium text-coral hover:bg-coral/10"
                        >
                          Remove
                        </button>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6">
                    <label
                      htmlFor="enquiry-city-input"
                      className="block text-xs font-semibold uppercase tracking-wider text-ink-muted"
                    >
                      Your City / Pin Code (Optional)
                    </label>
                    <input
                      id="enquiry-city-input"
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="e.g. Kochi, Kerala or Bengaluru 560001"
                      className="mt-2 w-full rounded-xl border border-border-sand bg-white px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-teal-abyss focus:outline-none"
                    />
                  </div>
                </>
              )}
            </div>

            {selectedItems.length > 0 && (
              <div className="border-t border-border-sand bg-cream-alt/50 p-6 space-y-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-whatsapp px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-whatsapp-hover"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Send Enquiry on WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={onClearAll}
                  className="w-full py-2 text-center text-xs font-medium text-ink-muted hover:text-ink"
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
