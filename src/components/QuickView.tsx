"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { buildWhatsAppUrl } from "@/data/farmData";
import {
  buildProductWhatsApp,
  formatPrice,
  type CatalogueProduct,
} from "@/lib/catalogue";
import { useDialog } from "@/lib/useDialog";
import {
  EASE,
  IconCheck,
  IconClose,
  IconMinus,
  IconPlus,
  IconWhatsApp,
} from "./ui";
import { ListingTags } from "./shop/ListingTags";
import { SpeciesCare } from "./shop/SpeciesCare";
import { DispatchNote } from "./shop/DispatchNote";

export function QuickView({
  product,
  currentQty,
  onClose,
  onAddOrUpdate,
}: {
  product: CatalogueProduct | null;
  currentQty: number;
  onClose: () => void;
  onAddOrUpdate: (product: CatalogueProduct, qty: number) => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const [qty, setQty] = useState(1);
  useDialog(!!product, dialogRef, onClose);

  useEffect(() => {
    if (product) setQty(Math.max(1, currentQty || 1));
  }, [product, currentQty]);

  const whatsappHref = product
    ? typeof window !== "undefined"
      ? buildProductWhatsApp(product, qty, window.location.origin + `/product/${product.id}`)
      : buildWhatsAppUrl(`Hello Midhula Farm Hut, I am interested in ${product.name}.`)
    : "#";

  return (
    <AnimatePresence>
      {product && (
        <>
          <motion.div
            className="fixed inset-0 z-[96] bg-abyss/40 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-hidden="true"
          />
          <div className="pointer-events-none fixed inset-0 z-[97] flex items-end justify-center md:items-center md:p-4">
            <motion.div
              ref={dialogRef}
              tabIndex={-1}
              className="pointer-events-auto relative flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-t-[28px] border border-line bg-pond md:max-h-[90vh] md:flex-row md:rounded-3xl"
              initial={{ opacity: 0, y: 80 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              transition={{ duration: 0.45, ease: EASE }}
              role="dialog"
              aria-modal="true"
              aria-label={product.name}
            >
              <button
                onClick={onClose}
                className="absolute right-3 top-3 z-10 grid size-11 place-items-center rounded-full border border-white/40 bg-surface/90 text-ink backdrop-blur md:right-4 md:top-4"
                aria-label="Close quick view"
              >
                <IconClose className="size-4" />
              </button>

              <div className="relative h-44 shrink-0 bg-moss sm:h-52 md:h-auto md:w-1/2 md:min-h-[520px]">
                {product.images[0] ? (
                  <img loading="lazy" decoding="async"
                    src={product.images[0]}
                    alt={product.name}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                ) : null}
                <div className="absolute inset-0 bg-gradient-to-t from-scrim/50 to-transparent md:bg-gradient-to-r" />
              </div>

              <div className="flex min-h-0 flex-1 flex-col">
                <div className="flex-1 overflow-y-auto p-5 md:p-9">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-navy/20 bg-navy/5 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-navy">
                      {product.category}
                    </span>
                    <span className="rounded-full border border-line px-3 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-fog">
                      {product.unit}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-black uppercase leading-none tracking-tight md:mt-5 md:text-4xl">
                    {product.name}
                  </h3>
                  <p className="mt-4 text-xl font-semibold text-navy">{formatPrice(product)}</p>
                  <p className="mt-3 text-sm leading-relaxed text-fog">{product.description}</p>
                  <div className="mt-3">
                    <ListingTags product={product} />
                  </div>
                  {product.imageKind !== "catalog-match" ? (
                    <p className="mt-2 text-xs text-muted">
                      Category photograph — not a verified photo of this exact batch.
                    </p>
                  ) : null}
                  <div className="mt-4">
                    <SpeciesCare product={product} />
                  </div>
                  <DispatchNote className="mt-3" />
                  <a
                    href={`/product/${product.id}`}
                    className="mt-4 inline-block text-sm font-semibold text-navy underline"
                  >
                    Open product page
                  </a>
                </div>

                <div className="shrink-0 border-t border-line bg-pond p-4 pb-[max(1rem,env(safe-area-inset-bottom))] md:p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 rounded-full border border-line px-1.5 py-1">
                      <button
                        type="button"
                        onClick={() => setQty((n) => Math.max(1, n - 1))}
                        className="grid size-10 place-items-center rounded-full"
                        aria-label="Decrease quantity"
                      >
                        <IconMinus className="size-3.5" />
                      </button>
                      <span className="w-6 text-center font-display text-base font-bold tabular-nums">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQty((n) => Math.min(99, n + 1))}
                        className="grid size-10 place-items-center rounded-full"
                        aria-label="Increase quantity"
                      >
                        <IconPlus className="size-3.5" />
                      </button>
                    </div>
                    <button
                      onClick={() => {
                        onAddOrUpdate(product, qty);
                        onClose();
                      }}
                      className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-navy py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-on-navy transition-transform duration-150 active:scale-[0.97]"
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
                    Send enquiry on WhatsApp
                  </a>
                  <p className="mt-2 text-center text-[10px] text-muted">
                    WhatsApp is an enquiry — it does not confirm an order.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
