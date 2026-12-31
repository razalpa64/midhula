"use client";

import Link from "next/link";
import type { CatalogueProduct } from "@/lib/catalogue";
import { formatPrice } from "@/lib/catalogue";

export function ProductCard({ product }: { product: CatalogueProduct }) {
  const img = product.images[0];
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-line bg-white">
      <Link href={`/product/${product.id}`} className="relative block aspect-square overflow-hidden bg-soft">
        {img ? (
          <img src={img} alt={product.name} className="h-full w-full object-cover" />
        ) : null}
        {product.imageKind !== "catalog-match" ? (
          <span className="absolute bottom-2 left-2 rounded bg-white/90 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-muted">
            Category photo
          </span>
        ) : null}
      </Link>
      <div className="flex flex-1 flex-col p-3">
        <p className="text-[10px] font-semibold uppercase tracking-wide text-muted">{product.category}</p>
        <Link href={`/product/${product.id}`} className="mt-0.5 line-clamp-2 font-display text-sm font-bold leading-snug">
          {product.name}
        </Link>
        <p className="mt-2 text-sm font-semibold text-navy">{formatPrice(product)}</p>
        <p className="mt-1 text-[11px] text-muted">{product.availability}</p>
      </div>
    </article>
  );
}
