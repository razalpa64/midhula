"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { CatalogueProduct } from "@/lib/catalogue";
import { CATALOGUE_PRODUCTS, buildProductWhatsApp, formatPrice, lineListed } from "@/lib/catalogue";
import { productImageAlt, productSummary } from "@/lib/seo";
import { pushRecent, toggleWish, useWishlistIds } from "@/lib/clientLists";
import { acquireScrollLock } from "@/lib/scrollLock";
import { useCart } from "../CartProvider";
import { ProductCard } from "./ProductCard";
import { IconBag, IconHeart, IconMinus, IconPlus, IconWhatsApp } from "../ui";
import { ListingTags } from "./ListingTags";
import { SpeciesCare } from "./SpeciesCare";
import { DispatchNote } from "./DispatchNote";

export function ProductDetail({
  product,
  related,
}: {
  product: CatalogueProduct;
  related: CatalogueProduct[];
}) {
  const cart = useCart();
  const [qty, setQty] = useState(1);
  const saved = useWishlistIds().includes(product.id);
  const [url, setUrl] = useState("");
  const [zoom, setZoom] = useState(false);
  const [recent, setRecent] = useState<typeof CATALOGUE_PRODUCTS>([]);
  const inBag = cart.quantities[product.id] ?? 0;

  useEffect(() => {
    setQty(Math.max(1, cart.quantities[product.id] ?? 1));
    // quantities read once per product
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product.id]);

  useEffect(() => {
    if (!zoom) return;
    const release = acquireScrollLock();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoom(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      release();
    };
  }, [zoom]);

  useEffect(() => {
    setUrl(window.location.href);
    const ids = pushRecent(product.id).filter((x) => x !== product.id);
    setRecent(CATALOGUE_PRODUCTS.filter((p) => ids.includes(p.id)).slice(0, 4));
  }, [product.id]);

  const wa = buildProductWhatsApp(product, qty, url || `/product/${product.id}`);

  return (
    <div className="mx-auto max-w-[1000px] px-4 py-8 pb-8">
      <nav aria-label="Breadcrumb" className="text-xs text-muted">
        <ol className="flex flex-wrap items-center gap-1">
          <li>
            <Link href="/" className="underline">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href={`/shop/${product.categorySlug}`} className="underline">
              {product.category}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page">{product.name}</li>
        </ol>
      </nav>
      <div className="mt-4 grid gap-8 md:grid-cols-2">
        <div>
          <button
            type="button"
            onClick={() => setZoom(true)}
            className="overflow-hidden rounded-3xl bg-soft"
          >
            <img src={product.images[0]} alt={productImageAlt(product)} className="aspect-square w-full object-cover" />
          </button>
          {zoom ? (
            <button
              type="button"
              className="fixed inset-0 z-[80] grid place-items-center bg-abyss/80 p-4"
              onClick={() => setZoom(false)}
              aria-label="Close image"
            >
              <img src={product.images[0]} alt={productImageAlt(product)} className="max-h-[90vh] max-w-full object-contain" />
            </button>
          ) : null}
          {product.imageKind !== "catalog-match" ? (
            <p className="mt-2 text-xs text-muted">
              Category photograph from the farm catalogue — not a verified photo of this exact batch.
            </p>
          ) : (
            <p className="mt-2 text-xs text-muted">Photograph from the Midhula Farm Hut WhatsApp catalogue.</p>
          )}
        </div>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wide text-muted">{product.category}</p>
          <h1 className="mt-1 font-display text-3xl font-extrabold leading-tight">{product.name}</h1>
          <p className="mt-4 text-2xl font-semibold text-navy">{formatPrice(product)}</p>
          <p className="mt-1 text-xs leading-relaxed text-muted">
            Listed rate per {product.unit}. The farm confirms the final rate for your batch on WhatsApp.
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <ListingTags product={product} />
            <span className="text-xs text-muted">Batch confirmed on WhatsApp. Not a stock count.</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted">{productSummary(product)}</p>
          <ul className="mt-4 space-y-1.5 text-[13px] text-muted">
            <li>Oxygen-packed dispatch from Chembuchira, Thrissur.</li>
            <li>Sold per {product.unit}.</li>
          </ul>
          <div className="mt-6 flex items-center gap-3">
            <div className="flex items-center rounded-full border border-line px-1">
              <button type="button" className="grid size-10 place-items-center" onClick={() => setQty((n) => Math.max(1, n - 1))} aria-label="Decrease">
                <IconMinus className="size-3.5" />
              </button>
              <span className="w-8 text-center font-bold tabular-nums">{qty}</span>
              <button type="button" className="grid size-10 place-items-center" onClick={() => setQty((n) => Math.min(99, n + 1))} aria-label="Increase">
                <IconPlus className="size-3.5" />
              </button>
            </div>
            <button
              type="button"
              onClick={() => cart.setQty(product, qty)}
              className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-navy text-sm font-semibold text-on-navy transition-transform duration-150 active:scale-[0.97]"
            >
              <IconBag className="size-4" />
              {inBag > 0 ? "Update bag" : "Add to bag"}
            </button>
          </div>
          <p className="mt-3 text-xs text-muted">
            Estimated for {qty} {qty === 1 ? product.unit : `${product.unit}s`}:{" "}
            <span className="font-semibold text-navy">{lineListed(product.minPrice, product.maxPrice, product.hasRange, qty)}</span>
            {" "}at listed rates.
          </p>
          <a
            href={wa}
            target="_blank"
            rel="noreferrer"
            className="mt-3 flex min-h-12 items-center justify-center gap-2 rounded-full border border-line text-sm font-semibold"
          >
            <IconWhatsApp className="size-4" />
            Send enquiry on WhatsApp
          </a>
          <p className="mt-2 text-[11px] text-muted">Opening WhatsApp sends an enquiry. It does not confirm an order.</p>
          <DispatchNote className="mt-4" />
          <div className="mt-4">
            <SpeciesCare product={product} />
          </div>
          <button
            type="button"
            onClick={() => toggleWish(product.id)}
            aria-pressed={saved}
            className={`mt-4 inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors ${
              saved ? "border-navy bg-navy text-on-navy" : "border-line bg-surface text-navy hover:border-navy"
            }`}
          >
            <IconHeart filled={saved} className="size-4" />
            {saved ? "Saved to wishlist · remove" : "Save to wishlist"}
          </button>
        </div>
      </div>
      {related.length > 0 ? (
        <div className="mt-12">
          <h2 className="font-display text-xl font-extrabold">More in {product.category}</h2>
          <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      ) : null}
      {recent.length > 0 ? (
        <div className="mt-12">
          <h2 className="font-display text-xl font-extrabold">Recently viewed</h2>
          <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
            {recent.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
