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
            className="fixed inset-0 z-[96] bg-abyss/80 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-hidden="true"
          />
          <div className="pointer-events-none fixed inset-0 z-[97] flex items-center justify-center p-4">
            <motion.div
              className="pointer-events-auto relative grid max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-line bg-pond md:grid-cols-2"
              initial={{ opacity: 0, y: 60, scale: 0.95, rotateX: 8 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
              exit={{ opacity: 0, y: 40, scale: 0.96 }}
              transition={{ duration: 0.55, ease: EASE }}
              style={{ transformPerspective: 1200 }}
              role="dialog"
              aria-modal="true"
              aria-label={`${fish.name} care sheet`}
            >
              <button
                onClick={onClose}
                className="absolute right-4 top-4 z-10 grid size-10 place-items-center rounded-full border border-line bg-abyss/60 backdrop-blur transition-colors hover:border-lime/60 hover:text-lime"
                aria-label="Close quick view"
              >
                <IconClose className="size-4" />
              </button>

              <div className="relative aspect-square bg-moss md:aspect-auto md:min-h-[520px]">
                <img
                  src={fish.imageSrc}
                  alt={fish.imageAlt}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-abyss/60 to-transparent md:bg-gradient-to-r" />
                <div className="absolute left-5 top-5 font-mono text-[10px] uppercase tracking-[0.22em] text-cream/80">
                  {fish.index} — Collection
                </div>
              </div>

              <div className="flex flex-col p-7 md:p-9">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-lime/30 bg-lime/10 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-lime">
                    {fish.category}
                  </span>
                  <span className="rounded-full border border-line px-3 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-fog">
                    {fish.availabilityLabel}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-3xl font-black uppercase leading-none tracking-tight md:text-4xl">
                  {fish.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-fog">
                  {fish.shortDescription}
                </p>

                <div className="mt-6 divide-y divide-line rounded-2xl border border-line">
                  {CARE_ROWS.map((row) => (
                    <div key={row.key} className="grid grid-cols-[110px_1fr] gap-3 px-4 py-2.5">
                      <span className="font-mono text-[9px] uppercase leading-relaxed tracking-[0.16em] text-fog">
                        {row.label}
                      </span>
                      <span className="text-xs leading-relaxed text-cream/90">
                        {fish.careSheet[row.key]}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex items-center gap-4">
                  <div className="flex items-center gap-3 rounded-full border border-line px-2 py-1.5">
                    <button
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      className="grid size-8 place-items-center rounded-full transition-colors hover:bg-white/5"
                      aria-label="Decrease quantity"
                    >
                      <IconMinus className="size-3.5" />
                    </button>
                    <span className="w-7 text-center font-display text-base font-bold tabular-nums">
                      {qty}
                    </span>
                    <button
                      onClick={() => setQty((q) => Math.min(99, q + 1))}
                      className="grid size-8 place-items-center rounded-full transition-colors hover:bg-white/5"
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
                    className="flex flex-1 items-center justify-center gap-2 rounded-full bg-lime py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-abyss transition-transform duration-300 hover:scale-[1.02]"
                  >
                    <IconCheck className="size-4" />
                    {currentQty > 0 ? "Update enquiry list" : "Add to enquiry list"}
                  </button>
                </div>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 flex items-center justify-center gap-2 rounded-full border border-line py-3.5 font-mono text-[11px] uppercase tracking-[0.16em] text-cream transition-colors hover:border-lime/60 hover:text-lime"
                >
                  <IconWhatsApp className="size-4" />
                  Ask about {fish.name}
                </a>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
