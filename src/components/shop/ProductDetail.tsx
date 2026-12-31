"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { CatalogueProduct } from "@/lib/catalogue";
import { buildProductWhatsApp, formatPrice } from "@/lib/catalogue";
import { ProductCard } from "./ProductCard";
import { IconMinus, IconPlus, IconWhatsApp } from "../ui";

const WISH_KEY = "mfh-catalogue-wishlist";

export function ProductDetail({
  product,
  related,
}: {
  product: CatalogueProduct;
  related: CatalogueProduct[];
}) {
  const [qty, setQty] = useState(1);
  const [saved, setSaved] = useState(false);
  const [url, setUrl] = useState("");

  useEffect(() => {
    setUrl(window.location.href);
    try {
      const raw = localStorage.getItem(WISH_KEY);
      const ids: string[] = raw ? JSON.parse(raw) : [];
      setSaved(ids.includes(product.id));
    } catch {
      /* ignore */
    }
  }, [product.id]);

  const toggleWish = () => {
    try {
      const raw = localStorage.getItem(WISH_KEY);
      const ids: string[] = raw ? JSON.parse(raw) : [];
      const next = ids.includes(product.id) ? ids.filter((x) => x !== product.id) : [...ids, product.id];
      localStorage.setItem(WISH_KEY, JSON.stringify(next));
      setSaved(next.includes(product.id));
    } catch {
      /* ignore */
    }
  };

  const wa = buildProductWhatsApp(product, qty, url || `/product/${product.id}`);

  return (
    <div className="mx-auto max-w-[1000px] px-4 py-8">
      <p className="text-xs text-muted">
        <Link href="/shop" className="underline">
          Catalogue
        </Link>{" "}
        / {product.category}
      </p>
      <div className="mt-4 grid gap-8 md:grid-cols-2">
        <div>
          <div className="overflow-hidden rounded-3xl bg-soft">
            <img src={product.images[0]} alt={product.name} className="aspect-square w-full object-cover" />
          </div>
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
          <p className="mt-2 text-sm text-muted">{product.availability}</p>
          <p className="mt-4 text-sm leading-relaxed text-muted">{product.description}</p>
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
            <a
              href={wa}
              target="_blank"
              rel="noreferrer"
              className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-navy text-sm font-semibold text-white"
            >
              <IconWhatsApp className="size-4" />
              Enquire on WhatsApp
            </a>
          </div>
          <p className="mt-2 text-[11px] text-muted">Opening WhatsApp sends an enquiry. It does not confirm an order.</p>
          <button type="button" onClick={toggleWish} className="mt-4 text-sm font-semibold underline">
            {saved ? "Remove from wishlist" : "Save to wishlist"}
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
    </div>
  );
}
