"use client";

import { useEffect, useMemo, useState } from "react";
import {
  CATALOGUE_CATEGORIES,
  CATALOGUE_PRODUCTS,
  formatPrice,
  type CatalogueProduct,
} from "@/lib/catalogue";
import { IconBag, IconMinus, IconPlus } from "./ui";

const FEATURED = 4;
const PAGE = 8;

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
  const [page, setPage] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [visible, setVisible] = useState(PAGE);
  const [per, setPer] = useState(FEATURED);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const sync = () => setPer(mq.matches ? FEATURED : 2);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const filtered = useMemo(() => {
    let list = CATALOGUE_PRODUCTS.filter((p) => {
      if (activeCategory && p.categorySlug !== activeCategory) return false;
      if (!q) return true;
      return `${p.name} ${p.category} ${p.unit}`.toLowerCase().includes(q);
    });
    if (sort === "price-asc") list = [...list].sort((a, b) => a.minPrice - b.minPrice);
    else if (sort === "price-desc") list = [...list].sort((a, b) => b.minPrice - a.minPrice);
    return list;
  }, [activeCategory, q, sort]);

  useEffect(() => {
    setPage(0);
    setVisible(PAGE);
    if (q || activeCategory) setExpanded(true);
  }, [activeCategory, q, sort]);

  const pages = Math.max(1, Math.ceil(filtered.length / per));
  const safePage = Math.min(page, pages - 1);
  const featured = filtered.slice(safePage * per, safePage * per + per);
  const shown = filtered.slice(0, visible);
  const remaining = Math.max(0, filtered.length - shown.length);

  const catTitle =
    CATALOGUE_CATEGORIES.find((c) => c.slug === activeCategory)?.title ?? null;

  const reset = () => {
    setLocalQ("");
    onClearSearch();
    onChangeCategory("");
    setExpanded(false);
  };

  return (
    <section id="shop" className="px-3 py-3 md:px-8 md:py-6">
      <div className="mx-auto max-w-[1180px] rounded-[22px] bg-soft px-3 py-5 md:rounded-[32px] md:px-10 md:py-10">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <h2 className="font-display text-[1.5rem] font-extrabold tracking-tight md:text-3xl">
            {catTitle ?? "In the shop"}
          </h2>
          <p className="max-w-sm text-[13px] leading-relaxed text-muted md:text-right md:text-sm">
            {CATALOGUE_PRODUCTS.length} listed products from the Nooluvally ponds. Prices as listed —
            live batch on WhatsApp.
          </p>
        </div>

        {!expanded ? (
          <>
            <div className="mt-4 grid grid-cols-2 gap-2.5 lg:mt-6 lg:grid-cols-4 lg:gap-3">
              {featured.map((product) => {
                const img = product.images[0];
                return (
                  <button
                    type="button"
                    key={product.id}
                    onClick={() => onQuickView(product)}
                    className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-navy text-left lg:aspect-[3/4] lg:rounded-[22px]"
                  >
                    {img ? (
                      <img
                        src={img}
                        alt={product.name}
                        className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : null}
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/15 to-transparent" />
                    <span className="absolute right-2 top-2 rounded-full bg-white/95 px-2 py-0.5 text-[10px] font-semibold text-navy md:right-2.5 md:top-2.5 md:px-2.5 md:py-1 md:text-[11px]">
                      {formatPrice(product)}
                    </span>
                    <span className="absolute inset-x-0 bottom-0 p-2.5 text-white md:p-4">
                      <span className="block line-clamp-2 font-display text-[13px] font-bold leading-tight md:text-lg">
                        {product.name}
                      </span>
                      <span className="mt-0.5 block truncate text-[10px] text-white/80 md:text-[11px]">
                        {product.category}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="mt-5 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setExpanded(true)}
                className="min-h-11 rounded-full bg-navy px-5 text-sm font-semibold text-white"
              >
                View more
              </button>
              <div className="flex gap-2">
                <button
                  type="button"
                  aria-label="Previous"
                  onClick={() => setPage((p) => (p - 1 + pages) % pages)}
                  className="grid size-10 place-items-center rounded-full border border-line bg-white text-navy"
                >
                  ‹
                </button>
                <button
                  type="button"
                  aria-label="Next"
                  onClick={() => setPage((p) => (p + 1) % pages)}
                  className="grid size-10 place-items-center rounded-full border border-line bg-white text-navy"
                >
                  ›
                </button>
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="sticky top-[calc(5.75rem+env(safe-area-inset-top))] z-20 -mx-1 mt-5 bg-soft/95 py-2 backdrop-blur-md md:static md:mx-0 md:bg-transparent md:py-0 md:backdrop-blur-none">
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
            <div className="mt-3 flex items-center justify-between gap-3">
              <p className="text-xs text-muted">
                {filtered.length} {filtered.length === 1 ? "product" : "products"}
                {q ? ` · “${localQ.trim()}”` : ""}
              </p>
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
                      {qty > 0 ? (
                        <span className="absolute left-2 top-2 rounded-full bg-navy px-2 py-0.5 text-[10px] font-semibold text-white">
                          {qty}
                        </span>
                      ) : null}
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
            <button
              type="button"
              onClick={reset}
              className="mt-4 mx-auto block text-sm font-semibold text-navy underline"
            >
              Show featured
            </button>
          </>
        )}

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
