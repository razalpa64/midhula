import type { MetadataRoute } from "next";
import { CATALOGUE_PRODUCTS } from "@/lib/catalogue";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/guides", "/contact", "/faq", "/reviews", "/shipping", "/returns", "/privacy", "/terms"].map(
    (path) => ({
      url: `${SITE_URL}${path || "/"}`,
    })
  );
  const products = CATALOGUE_PRODUCTS.map((p) => ({
    url: `${SITE_URL}/product/${p.id}`,
  }));
  return [...pages, ...products];
}
