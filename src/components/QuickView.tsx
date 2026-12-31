"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { buildFishEnquiryMessage, buildWhatsAppUrl, type FishItem } from "@/data/farmData";
import { useSmoothScroll } from "./SmoothScroll";
import {
  EASE,
  IconCheck,
  IconClose,
  IconMinus,
  IconPlus,
  IconWhatsApp,
} from "./ui";

const CARE_ROWS: { key: keyof FishItem["careSheet"]; label: string }[] = [
  { key: "tankSize", label: "Tank size" },
  { key: "temperature", label: "Temperature" },
  { key: "phHardness", label: "pH & hardness" },
  { key: "temperament", label: "Temperament" },
  { key: "diet", label: "Diet" },
  { key: "tip", label: "Pro tip" },
];

export function QuickView({
  fish,
  currentQty,
  onClose,
  onAddOrUpdate,
}: {
  fish: FishItem | null;
  currentQty: number;
  onClose: () => void;
  onAddOrUpdate: (fish: FishItem, qty: number) => void;
}) {
  const lenis = useSmoothScroll();
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (fish) {
      setQty(Math.max(1, currentQty || 1));
      if (lenis) lenis.stop();
      document.body.style.overflow = "hidden";
    } else {
      if (lenis) lenis.start();
      document.body.style.overflow = "";
    }
    return () => {
      if (lenis) lenis.start();
      document.body.style.overflow = "";
    };
  }, [fish, currentQty, lenis]);

  const whatsappHref = fish
    ? buildWhatsAppUrl(buildFishEnquiryMessage(fish.name, qty))
    : "#";

  return (
    <AnimatePresence>
      {fish && (
        <>
          <motion.div
            className="fixed inset-0 z-[96] bg-navy/40 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-hidden="true"
          />
          <div className="pointer-events-none fixed inset-0 z-[97] flex items-end justify-center md:items-center md:p-4">
            <motion.div
              className="pointer-events-auto relative flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-t-[28px] border border-line bg-pond md:max-h-[90vh] md:flex-row md:rounded-3xl"
              initial={{ opacity: 0, y: 80 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              transition={{ duration: 0.45, ease: EASE }}
              role="dialog"
              aria-modal="true"
              aria-label={`${fish.name} care sheet`}
            >
              <button
                onClick={onClose}
                className="absolute right-3 top-3 z-10 grid size-11 place-items-center rounded-full border border-white/40 bg-white/90 text-ink backdrop-blur md:right-4 md:top-4"
                aria-label="Close quick view"
              >
                <IconClose className="size-4" />
              </button>

              <div className="relative h-44 shrink-0 bg-moss sm:h-52 md:h-auto md:w-1/2 md:min-h-[520px]">
                <img
                  src={fish.imageSrc}
                  alt={fish.imageAlt}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-abyss/50 to-transparent md:bg-gradient-to-r" />
                <div className="absolute left-4 top-4 font-mono text-[10px] uppercase tracking-[0.22em] text-white/80">
                  {fish.index} — Collection
                </div>
              </div>

              <div className="flex min-h-0 flex-1 flex-col">
                <div className="flex-1 overflow-y-auto p-5 md:p-9">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-navy/20 bg-navy/5 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-navy">
                      {fish.category}
                    </span>
                    <span className="rounded-full border border-line px-3 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-fog">
                      {fish.availabilityLabel}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-black uppercase leading-none tracking-tight md:mt-5 md:text-4xl">
                    {fish.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-fog">{fish.shortDescription}</p>

                  <div className="mt-5 divide-y divide-line rounded-2xl border border-line">
                    {CARE_ROWS.map((row) => (
                      <div key={row.key} className="grid grid-cols-[92px_1fr] gap-3 px-3 py-2.5 md:grid-cols-[110px_1fr] md:px-4">
                        <span className="font-mono text-[9px] uppercase leading-relaxed tracking-[0.16em] text-fog">
                          {row.label}
                        </span>
                        <span className="text-xs leading-relaxed text-ink">{fish.careSheet[row.key]}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="shrink-0 border-t border-line bg-pond p-4 pb-[max(1rem,env(safe-area-inset-bottom))] md:p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 rounded-full border border-line px-1.5 py-1">
                      <button
                        type="button"
                        onClick={() => setQty((q) => Math.max(1, q - 1))}
                        className="grid size-10 place-items-center rounded-full"
                        aria-label="Decrease quantity"
                      >
                        <IconMinus className="size-3.5" />
                      </button>
                      <span className="w-6 text-center font-display text-base font-bold tabular-nums">{qty}</span>
                      <button
                        type="button"
                        onClick={() => setQty((q) => Math.min(99, q + 1))}
                        className="grid size-10 place-items-center rounded-full"
                        aria-label="Increase quantity"
                      >
                        <IconPlus className="size-3.5" />
                      </button>
                    </div>
                    <button
                      onClick={() => {
                        onAddOrUpdate(fish, qty);
                        onClose();
                      }}
                      className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-navy py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-white"
                    >
                      <IconCheck className="size-4" />
                      {currentQty > 0 ? "Update bag" : "Add to bag"}
                    </button>
                  </div>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2.5 flex min-h-12 items-center justify-center gap-2 rounded-full border border-line py-3 text-[11px] uppercase tracking-[0.16em] text-ink"
                  >
                    <IconWhatsApp className="size-4" />
                    Ask about {fish.name}
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
