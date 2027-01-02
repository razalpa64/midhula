"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { CatalogueCategory, CatalogueProduct } from "@/lib/catalogue";
import { ProductCard } from "./ProductCard";

export function ShopBrowser({
  products,
  categories,
  initialQ = "",
  initialCategory = "",
}: {
  products: CatalogueProduct[];
  categories: CatalogueCategory[];
  initialQ?: string;
  initialCategory?: string;
}) {
  const [q, setQ] = useState(initialQ);
  const [cat, setCat] = useState(initialCategory);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const qq = params.get("q");
    const cc = params.get("cat");
    if (qq) setQ(qq);
    if (cc) setCat(cc);
  }, []);
  const [unit, setUnit] = useState("all");
  const [sort, setSort] = useState("name");
  const [maxPrice, setMaxPrice] = useState(1000);

  const units = useMemo(() => Array.from(new Set(products.map((p) => p.unit))), [products]);

  const filtered = useMemo(() => {
    const n = q.trim().toLowerCase();
    let list = products.filter((p) => {
      if (cat && p.categorySlug !== cat) return false;
      if (unit !== "all" && p.unit !== unit) return false;
      if (p.minPrice > maxPrice) return false;
      if (n && !(`${p.name} ${p.category} ${p.unit}`).toLowerCase().includes(n)) return false;
      return true;
    });
    if (sort === "price-asc") list = [...list].sort((a, b) => a.minPrice - b.minPrice);
    else if (sort === "price-desc") list = [...list].sort((a, b) => b.minPrice - a.minPrice);
    else list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [products, q, cat, unit, sort, maxPrice]);

  const suggestions = useMemo(() => {
    const n = q.trim().toLowerCase();
    if (n.length < 2) return [];
    return products
      .filter((p) => p.name.toLowerCase().includes(n))
      .slice(0, 6);
  }, [q, products]);

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-6 md:py-8">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">Midhula Farm Hut</p>
      <h1 className="mt-1 font-display text-2xl font-extrabold md:text-3xl">Catalogue</h1>
      <p className="mt-2 text-sm text-muted">
        {products.length} products · 16 categories · Thrissur. Prices as listed; live batch confirmed on WhatsApp.
      </p>

      <div className="mt-6 grid gap-6 lg:grid-cols-[220px_1fr]">
        <aside className="space-y-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">Category</p>
            <div className="mt-2 flex flex-col gap-1">
              <button
                type="button"
                onClick={() => setCat("")}
                className={`rounded-full px-3 py-1.5 text-left text-sm ${cat === "" ? "bg-navy text-on-navy" : "bg-soft"}`}
              >
                All ({products.length})
              </button>
              {categories.map((c) => (
                <button
                  type="button"
                  key={c.slug}
                  onClick={() => setCat(c.slug)}
                  className={`rounded-full px-3 py-1.5 text-left text-sm ${cat === c.slug ? "bg-navy text-on-navy" : "bg-soft"}`}
                >
                  {c.title} ({c.productCount})
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">Unit</p>
            <select
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
              className="mt-2 w-full rounded-full border border-line bg-surface px-3 py-2 text-sm"
            >
              <option value="all">All units</option>
              {units.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">Max price (₹ min)</p>
            <input
              type="range"
              min={10}
              max={1000}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="mt-2 w-full"
            />
            <p className="text-xs text-muted">Up to ₹{maxPrice}</p>
          </div>
        </aside>

        <div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search products…"
                className="w-full rounded-full border border-line bg-surface px-4 py-2.5 text-sm outline-none focus:border-navy"
              />
              {suggestions.length > 0 ? (
                <ul className="absolute z-20 mt-1 w-full overflow-hidden rounded-2xl border border-line bg-surface shadow">
                  {suggestions.map((s) => (
                    <li key={s.id}>
                      <Link href={`/product/${s.id}`} className="block px-4 py-2 text-sm hover:bg-soft">
                        {s.name} <span className="text-muted">· {s.category}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="rounded-full border border-line bg-surface px-3 py-2.5 text-sm"
            >
              <option value="name">Name</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
            </select>
          </div>
          <p className="mt-3 text-xs text-muted">{filtered.length} results</p>
          <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          {filtered.length === 0 ? (
            <p className="mt-10 text-center text-sm text-muted">No products match those filters.</p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
