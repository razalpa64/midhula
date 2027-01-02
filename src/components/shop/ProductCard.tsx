"use client";

import Link from "next/link";
import type { CatalogueProduct } from "@/lib/catalogue";
import { formatPrice } from "@/lib/catalogue";
import { productImageAlt } from "@/lib/seo";
import { useCart } from "../CartProvider";
import { IconBag } from "../ui";
import { WishButton } from "./WishButton";
import { ListingTags } from "./ListingTags";

export function ProductCard({ product }: { product: CatalogueProduct }) {
  const img = product.images[0];
  const cart = useCart();
  const inBag = cart.quantities[product.id] ?? 0;

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="relative">
        <Link href={`/product/${product.id}`} className="block aspect-square overflow-hidden bg-soft">
          {img ? (
            <img loading="lazy" decoding="async" src={img} alt={productImageAlt(product)} className="h-full w-full object-cover" />
          ) : null}
          {product.imageKind !== "catalog-match" ? (
            <span className="absolute bottom-2 left-2 rounded bg-surface/90 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-muted">
              Category photo
            </span>
          ) : null}
        </Link>
        {inBag > 0 ? (
          <span className="pointer-events-none absolute left-2 top-2 rounded-full bg-navy px-2 py-0.5 text-[10px] font-semibold text-on-navy">
            In bag · {inBag}
          </span>
        ) : null}
        <WishButton id={product.id} name={product.name} className="absolute right-2 top-2" />
      </div>
      <div className="flex flex-1 flex-col p-3">
        <p className="text-[10px] font-semibold uppercase tracking-wide text-muted">{product.category}</p>
        <h3 className="mt-0.5 font-display text-sm font-bold leading-snug">
          <Link href={`/product/${product.id}`} className="line-clamp-2">
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 text-sm font-semibold text-navy">{formatPrice(product)}</p>
        <ListingTags product={product} className="mt-1" />
        <div className="mt-3">
          <button
            type="button"
            onClick={() => cart.add(product, 1)}
            className="flex min-h-10 w-full items-center justify-center gap-1.5 rounded-full bg-navy text-[11px] font-semibold text-on-navy transition-transform duration-150 active:scale-[0.97]"
          >
            <IconBag className="size-3.5" />
            {inBag > 0 ? "Add one more" : "Add to bag"}
            <span className="sr-only">{product.name}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
