"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useMemo } from "react";
import { buildWhatsAppUrl } from "@/data/farmData";
import { useSmoothScroll } from "./SmoothScroll";
import {
  EASE,
  IconClose,
  IconFish,
  IconMinus,
  IconPlus,
  IconWhatsApp,
} from "./ui";

interface SelectedItem {
  fish: {
    id: string;
    name: string;
    imageSrc: string;
    imageAlt: string;
    availabilityLabel: string;
  };
  qty: number;
}

export function EnquiryDrawer({
  selectedItems,
  totalCount,
  isOpen,
  toastDismissed,
  onDismissToast,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearAll,
}: {
  selectedItems: SelectedItem[];
  totalCount: number;
  isOpen: boolean;
  toastDismissed: boolean;
  onDismissToast: () => void;
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearAll: () => void;
}) {
  const lenis = useSmoothScroll();

  useEffect(() => {
    if (!isOpen) return;
    if (lenis) lenis.stop();
    document.body.style.overflow = "hidden";
    return () => {
      if (lenis) lenis.start();
      document.body.style.overflow = "";
    };
  }, [isOpen, lenis]);

  const whatsappHref = useMemo(() => {
    const lines = selectedItems.map(
      ({ fish, qty }) => `• ${fish.name}${qty > 1 ? ` × ${qty}` : ""}`
    );
    const message =
      lines.length > 0
        ? `Hello Midhula Farm Hut, I would like to enquire about:\n${lines.join("\n")}\n\nPlease share current availability, price and delivery details.`
        : "Hello Midhula Farm Hut, I would like to enquire about current ornamental fish availability, prices and delivery details.";
    return buildWhatsAppUrl(message);
  }, [selectedItems]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-[90] bg-navy/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.aside
            className="fixed right-0 top-0 z-[95] flex h-full w-full max-w-md flex-col border-l border-line bg-pond"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.55, ease: EASE }}
            role="dialog"
            aria-modal="true"
            aria-label="Enquiry list"
          >
            <div className="flex items-center justify-between border-b border-line px-6 py-5">
              <div>
                <h2 className="font-display text-xl font-extrabold uppercase tracking-tight">
                  Your bag
                </h2>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-fog">
                  {totalCount} {totalCount === 1 ? "item" : "items"} · saved on this device
                </p>
              </div>
              <button
                onClick={onClose}
                className="grid size-10 place-items-center rounded-full border border-line transition-colors hover:border-lime/60 hover:text-lime"
                aria-label="Close enquiry list"
              >
                <IconClose className="size-4" />
              </button>
            </div>

            <AnimatePresence>
              {!toastDismissed && totalCount > 0 && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden border-b border-line bg-lime/10"
                >
                  <div className="flex items-center justify-between gap-3 px-6 py-3">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-lime">
                      Your list is saved — come back anytime
                    </p>
                    <button
                      onClick={onDismissToast}
                      className="text-lime/70 transition-colors hover:text-lime"
                      aria-label="Dismiss"
                    >
                      <IconClose className="size-3.5" />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex-1 overflow-y-auto">
              {selectedItems.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center gap-4 px-8 text-center">
                  <span className="grid size-16 place-items-center rounded-full border border-line text-fog">
                    <IconFish className="size-7" />
                  </span>
                  <p className="text-sm text-fog">
                    Your bag is empty. Add a variety from the shop — we’ll confirm
                    live price and dispatch on WhatsApp.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      document.querySelector("#collection")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="rounded-full border border-navy px-5 py-2.5 text-xs font-semibold text-navy hover:bg-navy hover:text-white"
                  >
                    Browse the shop
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-line">
                  <AnimatePresence initial={false}>
                    {selectedItems.map(({ fish, qty }) => (
                      <motion.li
                        key={fish.id}
                        layout
                        initial={{ opacity: 0, x: 40 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 40 }}
                        transition={{ duration: 0.35, ease: EASE }}
                        className="flex gap-4 px-6 py-5"
                      >
                        <img
                          src={fish.imageSrc}
                          alt={fish.imageAlt}
                          className="size-16 shrink-0 rounded-2xl border border-line object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-display text-sm font-bold uppercase leading-tight tracking-tight">
                              {fish.name}
                            </h3>
                            <button
                              onClick={() => onRemoveItem(fish.id)}
                              className="text-fog transition-colors hover:text-lime"
                              aria-label={`Remove ${fish.name}`}
                            >
                              <IconClose className="size-3.5" />
                            </button>
                          </div>
                          <p className="mt-1 truncate font-mono text-[9px] uppercase tracking-[0.14em] text-fog">
                            {fish.availabilityLabel}
                          </p>
                          <div className="mt-3 flex items-center gap-3">
                            <button
                              onClick={() => onUpdateQty(fish.id, -1)}
                              className="grid size-7 place-items-center rounded-full border border-line transition-colors hover:border-lime hover:text-lime"
                              aria-label="Decrease quantity"
                            >
                              <IconMinus className="size-3" />
                            </button>
                            <span className="w-6 text-center font-display text-sm font-bold tabular-nums">
                              {qty}
                            </span>
                            <button
                              onClick={() => onUpdateQty(fish.id, 1)}
                              className="grid size-7 place-items-center rounded-full border border-line transition-colors hover:border-lime hover:text-lime"
                              aria-label="Increase quantity"
                            >
                              <IconPlus className="size-3" />
                            </button>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            <div className="border-t border-line px-6 py-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-fog">
                {BRAND_NOTE}
              </p>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="mt-4 flex items-center justify-center gap-2.5 rounded-full bg-navy py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white"
              >
                <IconWhatsApp className="size-4" />
                Checkout on WhatsApp
              </a>
              {selectedItems.length > 0 && (
                <button
                  onClick={onClearAll}
                  className="mt-3 w-full text-center font-mono text-[10px] uppercase tracking-[0.2em] text-fog underline underline-offset-4 transition-colors hover:text-lime"
                >
                  Clear list
                </button>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

const BRAND_NOTE =
  "Stock, pricing & dispatch days are confirmed on WhatsApp before payment.";
