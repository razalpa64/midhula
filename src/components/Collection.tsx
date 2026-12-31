"use client";

import { useEffect, useMemo, useState } from "react";
import {
  CATALOGUE_CATEGORIES,
  CATALOGUE_PRODUCTS,
  formatPrice,
  type CatalogueProduct,
} from "@/lib/catalogue";
import { readIds, toggleWish, WISH_KEY } from "@/lib/clientLists";
import { IconBag, IconHeart, IconMinus, IconPlus } from "./ui";

const PAGE = 8;
const PRICE_CEIL = Math.max(...CATALOGUE_PRODUCTS.map((p) => p.minPrice), 10);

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
  const [wished, setWished] = useState<string[]>([]);

  useEffect(() => {
    setWished(readIds(WISH_KEY));
  }, []);

  const filtered = useMemo(() => {
    let list = CATALOGUE_PRODUCTS.filter((p) => {
      if (activeCategory && p.categorySlug !== activeCategory) return false;
      if (p.minPrice > maxPrice) return false;
      if (!q) return true;
      return `${p.name} ${p.category} ${p.unit}`.toLowerCase().includes(q);
    });
    if (sort === "price-asc") list = [...list].sort((a, b) => a.minPrice - b.minPrice);
    else if (sort === "price-desc") list = [...list].sort((a, b) => b.minPrice - a.minPrice);
    return list;
  }, [activeCategory, q, sort, maxPrice]);

  useEffect(() => {
    setVisible(PAGE);
  }, [activeCategory, q, sort, maxPrice]);

  const shown = filtered.slice(0, visible);
  const remaining = Math.max(0, filtered.length - shown.length);

  const catTitle =
    CATALOGUE_CATEGORIES.find((c) => c.slug === activeCategory)?.title ?? null;

  const reset = () => {
    setLocalQ("");
    onClearSearch();
    onChangeCategory("");
    setSort("listed");
    setMaxPrice(PRICE_CEIL);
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

        <div className="sticky top-[calc(3.75rem+env(safe-area-inset-top))] z-20 -mx-1 mt-4 bg-soft/95 py-2 backdrop-blur-md md:static md:mx-0 md:bg-transparent md:py-0 md:backdrop-blur-none">
          <div className="no-scrollbar flex gap-2 overflow-x-auto px-1 pb-1 md:flex-wrap md:overflow-visible md:px-0">
            <button
              type="button"
              onClick={() => onChangeCategory("")}
              className={`shrink-0 rounded-full px-3.5 py-2 text-[12px] font-semibold ${
                activeCategory === "" ? "bg-navy text-white" : "bg-white text-muted"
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
                  activeCategory === cat.slug ? "bg-navy text-white" : "bg-white text-muted"
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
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
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-full border border-line bg-white px-3 py-1.5 text-xs text-ink"
            aria-label="Sort"
          >
            <option value="listed">Listed order</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
          </select>
            {(activeCategory || q || maxPrice < PRICE_CEIL || sort !== "listed") ? (
              <button type="button" onClick={reset} className="text-xs font-semibold text-navy underline">
                Clear filters
              </button>
            ) : null}
          </div>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2.5 sm:gap-5 lg:grid-cols-4">
          {shown.map((product) => {
            const qty = quantities[product.id] ?? 0;
            const img = product.images[0];
            return (
              <article
                key={product.id}
                className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm md:rounded-3xl"
              >
                <button
                  type="button"
                  onClick={() => onQuickView(product)}
                  className="relative block aspect-[4/5] w-full overflow-hidden bg-soft"
                >
                  {img ? (
                    <img src={img} alt={product.name} className="h-full w-full object-cover" />
                  ) : null}
                  {product.imageKind !== "catalog-match" ? (
                    <span className="absolute bottom-2 left-2 rounded-full bg-white/95 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-muted">
                      Category photo
                    </span>
                  ) : null}
                  {qty > 0 ? (
                    <span className="absolute left-2 top-2 rounded-full bg-navy px-2 py-0.5 text-[10px] font-semibold text-white">
                      {qty}
                    </span>
                  ) : null}
                  <span
                    role="button"
                    tabIndex={0}
                    onClick={(e) => {
                      e.stopPropagation();
                      setWished(toggleWish(product.id));
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.stopPropagation();
                        setWished(toggleWish(product.id));
                      }
                    }}
                    className={`absolute right-2 top-2 grid size-8 place-items-center rounded-full bg-white/95 ${
                      wished.includes(product.id) ? "text-navy" : "text-muted"
                    }`}
                    aria-label={wished.includes(product.id) ? "Remove from wishlist" : "Save to wishlist"}
                  >
                    <IconHeart className="size-3.5" />
                  </span>
                </button>
                <div className="flex flex-1 flex-col gap-2 p-2.5 md:px-4 md:py-3">
                  <button type="button" onClick={() => onQuickView(product)} className="text-left">
                    <p className="text-[10px] font-semibold uppercase tracking-wide text-muted">
                      {product.category}
                    </p>
                    <h3 className="mt-0.5 line-clamp-2 font-display text-[13px] font-bold leading-tight md:text-lg">
                      {product.name}
                    </h3>
                    <p className="mt-1 text-[12px] font-semibold text-navy md:text-sm">
                      {formatPrice(product)}
                    </p>
                  </button>
                  {qty === 0 ? (
                    <button
                      type="button"
                      onClick={() => onAddToBag(product)}
                      className="mt-auto flex min-h-10 w-full items-center justify-center gap-1.5 rounded-full bg-navy px-3 py-2 text-[11px] font-semibold text-white"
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
              </article>
            );
          })}
        </div>

        {remaining > 0 ? (
          <div className="mt-6 flex flex-col items-center gap-2">
            <button
              type="button"
              onClick={() => setVisible((n) => n + PAGE)}
              className="min-h-11 rounded-full bg-navy px-6 py-2.5 text-sm font-semibold text-white"
            >
              View more
            </button>
            <p className="text-xs text-muted">
              Showing {shown.length} of {filtered.length}
            </p>
          </div>
        ) : null}

        {filtered.length === 0 ? (
          <div className="mt-10 text-center">
            <p className="text-sm text-muted">No products match that search.</p>
            <button
              type="button"
              onClick={reset}
              className="mt-4 min-h-11 rounded-full bg-navy px-5 py-2 text-sm font-semibold text-white"
            >
              Reset shop
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
