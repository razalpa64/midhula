import type { MetadataRoute } from "next";
import { CATALOGUE_PRODUCTS } from "@/lib/catalogue";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://midhulafarmhut.com";
  const pages = ["", "/about", "/guides", "/contact", "/faq", "/reviews", "/shipping", "/returns", "/privacy", "/terms", "/shop/wishlist"].map((path) => ({
    url: `${base}${path || "/"}`,
  }));
  const products = CATALOGUE_PRODUCTS.map((p) => ({
    url: `${base}/product/${p.id}`,
  }));
  return [...pages, ...products];
}
