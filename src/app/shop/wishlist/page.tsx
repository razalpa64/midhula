"use client";

import Link from "next/link";
import { useCart } from "@/components/CartProvider";
import { ProductCard } from "@/components/shop/ProductCard";
import { PublicShell } from "@/components/PublicShell";
import { IconBag, IconWhatsApp } from "@/components/ui";
import { buildWhatsAppUrl } from "@/data/farmData";
import { CATALOGUE_PRODUCTS } from "@/lib/catalogue";
import { useWishlistIds } from "@/lib/clientLists";

export default function WishlistPage() {
  const ids = useWishlistIds();
  const cart = useCart();
  const items = CATALOGUE_PRODUCTS.filter((p) => ids.includes(p.id));
  const notInBag = items.filter((p) => (cart.quantities[p.id] ?? 0) === 0);

  const whatsAppHref = buildWhatsAppUrl(
    [
      "Hello Midhula Farm Hut, I saved these varieties and would like to ask about the current price and batch:",
      ...items.map((p) => `- ${p.name}`),
    ].join("\n")
  );

  return (
    <PublicShell>
      <main id="main-content" className="mx-auto max-w-[1200px] px-4 py-8">
        <h1 className="font-display text-2xl font-extrabold md:text-3xl">Wishlist</h1>
        <p className="mt-2 text-sm text-muted">
          {items.length} saved on this device · Midhula Farm Hut
        </p>

        {items.length === 0 ? (
          <div className="mt-8 rounded-3xl border border-dashed border-line bg-soft px-6 py-12 text-center">
            <p className="font-display text-lg font-bold">Nothing saved yet</p>
            <p className="mx-auto mt-2 max-w-sm text-sm text-muted">
              Tap the heart on any variety to keep it here. Your list stays on this device.
            </p>
            <Link
              href="/#shop"
              className="mt-5 inline-flex min-h-11 items-center rounded-full bg-navy px-5 text-sm font-semibold text-on-navy"
            >
              Browse the shop
            </Link>
          </div>
        ) : (
          <>
            <div className="mt-5 flex flex-wrap gap-2">
              {notInBag.length > 0 ? (
                <button
                  type="button"
                  onClick={() => notInBag.forEach((p) => cart.add(p, 1))}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-navy px-5 text-sm font-semibold text-on-navy"
                >
                  <IconBag className="size-4" />
                  Add {notInBag.length === 1 ? "it" : `all ${notInBag.length}`} to bag
                </button>
              ) : null}
              <a
                href={whatsAppHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-surface px-5 text-sm font-semibold text-navy"
              >
                <IconWhatsApp className="size-4" />
                Ask about these on WhatsApp
              </a>
            </div>
            <p className="mt-2 text-[11px] text-muted">
              Asking on WhatsApp sends an enquiry. It does not confirm an order or price.
            </p>
            <h2 className="sr-only">Saved products</h2>
            <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
              {items.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </>
        )}
      </main>
    </PublicShell>
  );
}
