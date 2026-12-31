"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { CatalogueProduct } from "@/lib/catalogue";
import { buildProductWhatsApp, formatPrice } from "@/lib/catalogue";
import { useCart } from "../CartProvider";
import { ProductCard } from "./ProductCard";
import { IconBag, IconMinus, IconPlus, IconWhatsApp } from "../ui";

const WISH_KEY = "mfh-catalogue-wishlist";

export function ProductDetail({
  product,
  related,
}: {
  product: CatalogueProduct;
  related: CatalogueProduct[];
}) {
  const cart = useCart();
  const [qty, setQty] = useState(1);
  const [saved, setSaved] = useState(false);
  const [url, setUrl] = useState("");
  const inBag = cart.quantities[product.id] ?? 0;

  useEffect(() => {
    setQty(Math.max(1, cart.quantities[product.id] ?? 1));
    // quantities read once per product
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product.id]);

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
    <div className="mx-auto max-w-[1000px] px-4 py-8 pb-36 md:pb-8">
      <p className="text-xs text-muted">
        <Link href="/#shop" className="underline">
          Shop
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
          <ul className="mt-4 space-y-1.5 text-[13px] text-muted">
            <li>Listed price — live batch confirmed on WhatsApp before payment.</li>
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
              className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-navy text-sm font-semibold text-white"
            >
              <IconBag className="size-4" />
              {inBag > 0 ? "Update bag" : "Add to bag"}
            </button>
          </div>
          <a
            href={wa}
            target="_blank"
            rel="noreferrer"
            className="mt-3 flex min-h-12 items-center justify-center gap-2 rounded-full border border-line text-sm font-semibold"
          >
            <IconWhatsApp className="size-4" />
            Enquire on WhatsApp
          </a>
          <p className="mt-2 text-[11px] text-muted">Opening WhatsApp sends an enquiry. It does not confirm an order.</p>
          <button type="button" onClick={toggleWish} className="mt-4 text-sm font-semibold underline">
            {saved ? "Remove from wishlist" : "Save to wishlist"}
          </button>
        </div>
      </div>
      <div className="fixed inset-x-0 z-[60] border-t border-line bg-page/95 px-3 py-2 backdrop-blur-md md:hidden bottom-[calc(3.25rem+env(safe-area-inset-bottom))]">
        <div className="flex items-center gap-3">
          <p className="min-w-0 flex-1 text-sm font-semibold text-navy">{formatPrice(product)}</p>
          <button
            type="button"
            onClick={() => cart.setQty(product, qty)}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-navy px-5 text-sm font-semibold text-white"
          >
            <IconBag className="size-4" />
            {inBag > 0 ? "Update bag" : "Add"}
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
