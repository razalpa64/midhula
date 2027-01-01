import type { MetadataRoute } from "next";
import { CATALOGUE_CATEGORIES, CATALOGUE_PRODUCTS } from "@/lib/catalogue";
import { absoluteUrl, STATIC_PUBLIC_PATHS } from "@/lib/seo";

// Canonical public pages only: home, information pages, category pages and product pages.
// Not included: /shop (redirects to /), /shop/wishlist (saved on this device, noindex), /admin, /audit.
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = STATIC_PUBLIC_PATHS.map((path) => ({ url: absoluteUrl(path) }));
  const categories: MetadataRoute.Sitemap = CATALOGUE_CATEGORIES.map((c) => ({
    url: absoluteUrl(`/shop/${c.slug}`),
  }));
  const products: MetadataRoute.Sitemap = CATALOGUE_PRODUCTS.map((p) => ({
    url: absoluteUrl(`/product/${p.id}`),
    lastModified: p.updatedAt,
  }));
  return [...pages, ...categories, ...products];
}
