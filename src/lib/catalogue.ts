import data from "@/data/catalogue.json";

export type CatalogueProduct = (typeof data.products)[number];
export type CatalogueCategory = (typeof data.categories)[number];

export const CATALOGUE = data;
export const CATALOGUE_PRODUCTS = data.products as CatalogueProduct[];
export const CATALOGUE_CATEGORIES = data.categories as CatalogueCategory[];
export const CATALOGUE_WHATSAPP = "918129120437";

export function formatPrice(p: CatalogueProduct): string {
  if (p.hasRange) return `₹${p.minPrice}–₹${p.maxPrice} / ${p.unit}`;
  return `₹${p.price} / ${p.unit}`;
}

export function productById(id: string) {
  return CATALOGUE_PRODUCTS.find((p) => p.id === id);
}

export function productsByCategory(slug: string) {
  return CATALOGUE_PRODUCTS.filter((p) => p.categorySlug === slug);
}

export function relatedProducts(p: CatalogueProduct, limit = 6) {
  return CATALOGUE_PRODUCTS.filter((x) => x.category === p.category && x.id !== p.id).slice(
    0,
    limit
  );
}

export function buildProductWhatsApp(p: CatalogueProduct, qty: number, url: string) {
  const q = Math.max(1, Math.min(99, Math.floor(qty) || 1));
  const msg = `Hello Midhula Farm Hut, I would like to enquire about:
• ${p.name} — ${formatPrice(p)} × ${q}
Category: ${p.category}
Product: ${url}

This is an enquiry only — not a confirmed order. Please share current batch photos, availability and dispatch.`;
  return `https://wa.me/${CATALOGUE_WHATSAPP}?text=${encodeURIComponent(msg)}`;
}

export function searchProducts(q: string, list: CatalogueProduct[] = CATALOGUE_PRODUCTS) {
  const n = q.trim().toLowerCase();
  if (!n) return list;
  return list.filter(
    (p) =>
      p.name.toLowerCase().includes(n) ||
      p.category.toLowerCase().includes(n) ||
      p.unit.toLowerCase().includes(n)
  );
}
