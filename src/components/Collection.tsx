"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  CATALOGUE_CATEGORIES,
  CATALOGUE_PRODUCTS,
  formatPrice,
  type CatalogueProduct,
} from "@/lib/catalogue";
import { buildWhatsAppUrl } from "@/data/farmData";
import { rankProducts } from "@/lib/search";
import { IconBag, IconClose, IconMinus, IconPlus } from "./ui";
import { useDialog } from "@/lib/useDialog";
import { WishButton } from "./shop/WishButton";
import { motion } from "motion/react";
import { EASE } from "./ui";
import { ListingTags } from "./shop/ListingTags";
import { speciesCareFor } from "@/data/speciesCare";
import { productImageAlt } from "@/lib/seo";
import Link from "next/link";

const PAGE = 8;
const PRICE_CEIL = Math.max(...CATALOGUE_PRODUCTS.map((p) => p.minPrice), 10);

type TankFilter = "any" | "community" | "solo";
const TANK_OPTIONS: { value: TankFilter; label: string }[] = [
  { value: "any", label: "Any tank" },
  { value: "community", label: "Community tank" },
  { value: "solo", label: "Keep alone or species tank" },
];

export function Collection({
  quantities,
  activeCategory,
  searchQuery,
  onChangeCategory,
  onAddToBag,
  onUpdateQty,
  onQuickView,
  onClearSearch,
}: {
  quantities: Record<string, number>;
  activeCategory: string;
  searchQuery: string;
  onChangeCategory: (slug: string) => void;
  onAddToBag: (product: CatalogueProduct) => void;
  onUpdateQty: (id: string, delta: number) => void;
  onQuickView: (product: CatalogueProduct) => void;
  onClearSearch: () => void;
}) {
  const [localQ, setLocalQ] = useState(searchQuery);
  useEffect(() => {
    setLocalQ(searchQuery);
  }, [searchQuery]);
  const q = localQ.trim().toLowerCase();

  const [sort, setSort] = useState("listed");
  const [visible, setVisible] = useState(PAGE);
  const [maxPrice, setMaxPrice] = useState(PRICE_CEIL);
  const [tank, setTank] = useState<TankFilter>("any");
  const [sheetOpen, setSheetOpen] = useState(false);
  const sheetRef = useRef<HTMLDivElement>(null);
  useDialog(sheetOpen, sheetRef, () => setSheetOpen(false));

  const filtered = useMemo(() => {
    let list = CATALOGUE_PRODUCTS.filter((p) => {
      if (activeCategory && p.categorySlug !== activeCategory) return false;
      if (p.minPrice > maxPrice) return false;
      if (tank !== "any") {
        // Only species with sourced care data can be filtered by tank type. Unconfirmed
        // species are left out of these two filters rather than guessed.
        const c = speciesCareFor(p.categorySlug)?.compatibility;
        if (!c) return false;
        if (tank === "community" && c !== "community") return false;
        if (tank === "solo" && c === "community") return false;
      }
      return true;
    });
    // Typo-tolerant, ranked by relevance; returns the list unchanged when there is no query.
    list = rankProducts(list, q);
    if (sort === "price-asc") list = [...list].sort((a, b) => a.minPrice - b.minPrice);
    else if (sort === "price-desc") list = [...list].sort((a, b) => b.minPrice - a.minPrice);
    return list;
  }, [activeCategory, q, sort, maxPrice, tank]);

  useEffect(() => {
    setVisible(PAGE);
  }, [activeCategory, q, sort, maxPrice, tank]);

  const shown = filtered.slice(0, visible);
  const remaining = Math.max(0, filtered.length - shown.length);

  const catTitle =
    CATALOGUE_CATEGORIES.find((c) => c.slug === activeCategory)?.title ?? null;
  const filterCount =
    (activeCategory ? 1 : 0) + (maxPrice < PRICE_CEIL ? 1 : 0) + (sort !== "listed" ? 1 : 0) + (tank !== "any" ? 1 : 0);

  const reset = () => {
    setLocalQ("");
    onClearSearch();
    onChangeCategory("");
    setSort("listed");
    setMaxPrice(PRICE_CEIL);
    setTank("any");
  };

  return (
    <section id="shop" className="px-3 py-3 md:px-8 md:py-6">
      <div className="mx-auto max-w-[1180px] rounded-[22px] bg-soft px-3 py-5 md:rounded-[32px] md:px-10 md:py-10">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">
            Midhula Farm Hut · Thrissur
          </p>
          <h2 className="mt-1 font-display text-[1.5rem] font-extrabold tracking-tight md:text-3xl">
            {catTitle ?? "Shop"}
          </h2>
          <p className="mt-1.5 max-w-lg text-[13px] leading-relaxed text-muted md:text-sm">
            {CATALOGUE_PRODUCTS.length} listed products. Add to your bag — live batch
            and dispatch are confirmed on WhatsApp before payment.
          </p>
        </div>

        <div className="sticky top-[calc(4.1rem+env(safe-area-inset-top))] z-20 -mx-1 mt-4 flex items-center justify-between gap-3 bg-soft/95 pb-2 pt-0 backdrop-blur-md md:hidden">
          <p className="min-w-0 truncate text-xs text-muted">
            <span className="font-semibold text-ink">{catTitle ?? "All varieties"}</span>
            {` · ${filtered.length} ${filtered.length === 1 ? "product" : "products"}`}
          </p>
          <button
            type="button"
            onClick={() => setSheetOpen(true)}
            aria-haspopup="dialog"
            className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full bg-navy px-4 text-xs font-semibold text-on-navy"
          >
            Filter &amp; sort
            {filterCount > 0 ? (
              <span className="grid size-4 place-items-center rounded-full bg-surface text-[10px] text-navy">
                {filterCount}
              </span>
            ) : null}
          </button>
        </div>

        <div className="hidden md:block md:mt-4">
          <div className="no-scrollbar flex gap-2 overflow-x-auto px-1 pb-1 md:flex-wrap md:overflow-visible md:px-0">
            <button
              type="button"
              onClick={() => onChangeCategory("")}
              className={`shrink-0 rounded-full px-3.5 py-2 text-[12px] font-semibold ${
                activeCategory === "" ? "bg-navy text-on-navy" : "bg-surface text-muted"
              }`}
            >
              All
            </button>
            {CATALOGUE_CATEGORIES.map((cat) => (
              <button
                type="button"
                key={cat.slug}
                onClick={() => onChangeCategory(cat.slug)}
                className={`shrink-0 rounded-full px-3.5 py-2 text-[12px] font-semibold ${
                  activeCategory === cat.slug ? "bg-navy text-on-navy" : "bg-surface text-muted"
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-3 hidden flex-wrap items-center justify-between gap-3 md:flex">
          <p className="text-xs text-muted">
            {filtered.length} {filtered.length === 1 ? "product" : "products"}
            {q ? ` · “${localQ.trim()}”` : ""}
            {maxPrice < PRICE_CEIL ? ` · listed up to ₹${maxPrice}` : ""}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <label className="flex items-center gap-2 text-xs text-muted">
              Max listed ₹{maxPrice}
              <input
                type="range"
                min={10}
                max={PRICE_CEIL}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
              />
            </label>
          <select
            value={tank}
            onChange={(e) => setTank(e.target.value as TankFilter)}
            className="rounded-full border border-line bg-surface px-3 py-1.5 text-xs text-ink"
            aria-label="Tank type"
          >
            {TANK_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-full border border-line bg-surface px-3 py-1.5 text-xs text-ink"
            aria-label="Sort"
          >
            <option value="listed">Listed order</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
          </select>
            {(activeCategory || q || maxPrice < PRICE_CEIL || sort !== "listed" || tank !== "any") ? (
              <button type="button" onClick={reset} className="text-xs font-semibold text-navy underline">
                Clear filters
              </button>
            ) : null}
          </div>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2.5 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {shown.map((product, i) => {
            const qty = quantities[product.id] ?? 0;
            const img = product.images[0];
            return (
              <motion.article
                key={product.id}
                initial={{ opacity: 0, y: 6 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -6% 0px" }}
                transition={{ duration: 0.45, delay: (i % 4) * 0.03, ease: EASE }}
                className="group flex flex-col overflow-hidden rounded-2xl bg-surface shadow-sm transition-shadow duration-500 md:rounded-3xl md:hover:shadow-lg md:hover:shadow-navy/5"
              >
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => onQuickView(product)}
                    className="relative block aspect-[4/5] w-full overflow-hidden bg-soft"
                  >
                    {img ? (
                      <img
                        loading="lazy"
                        decoding="async"
                        src={img}
                        alt={productImageAlt(product)}
                        className="h-full w-full object-cover md:transition-transform md:duration-700 md:group-hover:scale-[1.02]"
                      />
                    ) : null}
                    {product.imageKind !== "catalog-match" ? (
                      <span className="absolute bottom-2 left-2 rounded-full bg-surface/95 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-muted">
                        Category photo
                      </span>
                    ) : null}
                  </button>
                  {qty > 0 ? (
                    <span className="pointer-events-none absolute left-2 top-2 rounded-full bg-navy px-2 py-0.5 text-[10px] font-semibold text-on-navy">
                      In bag · {qty}
                    </span>
                  ) : null}
                  <WishButton id={product.id} name={product.name} className="absolute right-2 top-2" />
                </div>
                <div className="flex flex-1 flex-col gap-2 p-2.5 md:px-4 md:py-3">
                  <div>
                    <p className="hidden text-[10px] font-semibold uppercase tracking-wide text-muted md:block">
                      {product.category}
                    </p>
                    <h3 className="mt-0.5 line-clamp-2 font-display text-[13px] font-bold leading-tight md:text-lg">
                      <Link href={`/product/${product.id}`} className="text-left">
                        {product.name}
                      </Link>
                    </h3>
                    <p className="mt-1 text-[12px] font-semibold text-navy md:text-sm">{formatPrice(product)}</p>
                    <ListingTags product={product} className="mt-1.5" />
                  </div>
                  {qty === 0 ? (
                    <button
                      type="button"
                      onClick={() => onAddToBag(product)}
                      className="mt-auto flex min-h-10 w-full items-center justify-center gap-1.5 rounded-full bg-navy px-3 py-2 text-[11px] font-semibold text-on-navy transition-transform duration-150 active:scale-[0.97]"
                    >
                      <IconBag className="size-3.5" />
                      Add
                    </button>
                  ) : (
                    <div className="mt-auto flex min-h-10 w-full items-center justify-between rounded-full border border-line bg-soft px-1 py-1">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(product.id, -1)}
                        className="grid size-8 place-items-center"
                        aria-label={`Decrease ${product.name}`}
                      >
                        <IconMinus className="size-3" />
                      </button>
                      <span className="w-5 text-center text-sm font-bold tabular-nums">{qty}</span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(product.id, 1)}
                        className="grid size-8 place-items-center"
                        aria-label={`Increase ${product.name}`}
                      >
                        <IconPlus className="size-3" />
                      </button>
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>

        {remaining > 0 ? (
          <div className="mt-6 flex flex-col items-center gap-2">
            <button
              type="button"
              onClick={() => setVisible((n) => n + PAGE)}
              className="min-h-11 rounded-full bg-navy px-6 py-2.5 text-sm font-semibold text-on-navy"
            >
              View more
            </button>
            <p className="text-xs text-muted">
              Showing {shown.length} of {filtered.length}
            </p>
          </div>
        ) : null}

        {sheetOpen ? (
          <div
            ref={sheetRef}
            tabIndex={-1}
            className="fixed inset-0 z-[70] outline-none md:hidden"
            role="dialog"
            aria-modal="true"
            aria-labelledby="filter-sheet-title"
          >
            <div aria-hidden="true" onClick={() => setSheetOpen(false)} className="absolute inset-0 bg-abyss/40" />
            <div className="absolute inset-x-0 bottom-0 max-h-[82dvh] overflow-y-auto overscroll-contain rounded-t-[26px] bg-page px-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] pt-3 shadow-2xl">
              <div className="mx-auto h-1 w-10 rounded-full bg-line" />
              <div className="mt-4 flex items-center justify-between gap-3">
                <h2 id="filter-sheet-title" className="font-display text-lg font-extrabold tracking-tight">
                  Filter &amp; sort
                </h2>
                <div className="flex items-center gap-2">
                  {filterCount > 0 ? (
                    <button type="button" onClick={reset} className="min-h-11 px-2 text-sm font-semibold text-navy underline">
                      Clear
                    </button>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => setSheetOpen(false)}
                    className="grid size-11 place-items-center rounded-full border border-line bg-surface text-ink"
                    aria-label="Close filters"
                  >
                    <IconClose className="size-4" />
                  </button>
                </div>
              </div>

              <div className="mt-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">Variety</p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => onChangeCategory("")}
                    className={`rounded-full px-3.5 py-2 text-[12px] font-semibold ${
                      activeCategory === "" ? "bg-navy text-on-navy" : "bg-soft text-muted"
                    }`}
                  >
                    All
                  </button>
                  {CATALOGUE_CATEGORIES.map((cat) => (
                    <button
                      type="button"
                      key={cat.slug}
                      onClick={() => onChangeCategory(cat.slug)}
                      className={`rounded-full px-3.5 py-2 text-[12px] font-semibold ${
                        activeCategory === cat.slug ? "bg-navy text-on-navy" : "bg-soft text-muted"
                      }`}
                    >
                      {cat.title}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <label className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">
                  Max listed price
                  <span className="text-sm font-bold normal-case tracking-normal text-ink">₹{maxPrice}</span>
                </label>
                <input
                  type="range"
                  min={10}
                  max={PRICE_CEIL}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="mt-3 w-full accent-navy"
                />
              </div>

              <div className="mt-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">Tank type</p>
                <select
                  value={tank}
                  onChange={(e) => setTank(e.target.value as TankFilter)}
                  className="mt-2.5 min-h-11 w-full rounded-2xl border border-line bg-surface px-4 text-sm text-ink"
                  aria-label="Tank type"
                >
                  {TANK_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mt-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">Sort by</p>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="mt-2.5 min-h-11 w-full rounded-2xl border border-line bg-surface px-4 text-sm text-ink"
                  aria-label="Sort"
                >
                  <option value="listed">Listed order</option>
                  <option value="price-asc">Price: low to high</option>
                  <option value="price-desc">Price: high to low</option>
                </select>
              </div>

              <button
                type="button"
                onClick={() => setSheetOpen(false)}
                className="mt-7 min-h-12 w-full rounded-full bg-navy text-sm font-semibold text-on-navy"
              >
                Show {filtered.length} {filtered.length === 1 ? "product" : "products"}
              </button>
            </div>
          </div>
        ) : null}

        {filtered.length === 0 ? (
          <div className="mt-10 text-center">
            <p className="text-sm text-muted">
              {localQ.trim() ? `Nothing listed for “${localQ.trim()}”.` : "No products match these filters."}
            </p>
            {localQ.trim() ? (
              <a
                href={buildWhatsAppUrl(
                  `Hello Midhula Farm Hut, do you have "${localQ.trim()}"? Please confirm the price and current batch.`
                )}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex min-h-11 items-center rounded-full border border-line bg-surface px-5 text-sm font-semibold text-navy"
              >
                Ask on WhatsApp
              </a>
            ) : null}
            <button
              type="button"
              onClick={reset}
              className="mt-4 min-h-11 rounded-full bg-navy px-5 py-2 text-sm font-semibold text-on-navy"
            >
              Reset shop
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
