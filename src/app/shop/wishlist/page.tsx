"use client";

import { useEffect, useState } from "react";
import { ShopChrome } from "@/components/shop/ShopChrome";
import { ProductCard } from "@/components/shop/ProductCard";
import { Footer } from "@/components/Footer";
import { CATALOGUE_PRODUCTS } from "@/lib/catalogue";

const WISH_KEY = "mfh-catalogue-wishlist";

export default function WishlistPage() {
  const [ids, setIds] = useState<string[]>([]);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(WISH_KEY);
      setIds(raw ? JSON.parse(raw) : []);
    } catch {
      setIds([]);
    }
  }, []);
  const items = CATALOGUE_PRODUCTS.filter((p) => ids.includes(p.id));
  return (
    <div className="min-h-screen bg-page">
      <ShopChrome wishlistCount={ids.length} />
      <div className="mx-auto max-w-[1200px] px-4 py-8">
        <h1 className="font-display text-2xl font-extrabold">Wishlist</h1>
        <p className="mt-2 text-sm text-muted">{items.length} saved · Midhula Farm Hut</p>
        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}
