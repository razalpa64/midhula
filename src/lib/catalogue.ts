import data from "@/data/catalogue.json";
import { rankProducts } from "./search";

export type CatalogueProduct = (typeof data.products)[number];
export type CatalogueCategory = (typeof data.categories)[number];

export const CATALOGUE = data;
export const CATALOGUE_PRODUCTS = data.products as CatalogueProduct[];
export const CATALOGUE_CATEGORIES = data.categories as CatalogueCategory[];
export const CATALOGUE_WHATSAPP = "918129120437";

// Per-batch stock is not supplied by the farm yet, so every listing reads "Enquire". Do not show
// "Available" or "Limited" until the farm provides real stock for that batch.
export const STOCK_STATUS_LABEL = "Enquire";

export function formatPrice(p: CatalogueProduct): string {
  if (p.hasRange) return `₹${p.minPrice}–₹${p.maxPrice} / ${p.unit}`;
  return `₹${p.price} / ${p.unit}`;
}

export function lineListed(minPrice: number, maxPrice: number, hasRange: boolean, qty: number) {
  const q = Math.max(1, Math.min(99, Math.floor(qty) || 1));
  if (hasRange) return `₹${minPrice * q}–₹${maxPrice * q}`;
  return `₹${minPrice * q}`;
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

1. Product: ${p.name}
   Category: ${p.category}
   Quantity: ${q} ${p.unit}
   Listed price: ${formatPrice(p)}
   Listed line: ${lineListed(p.minPrice, p.maxPrice, p.hasRange, q)}
   Product: ${url}

This is an enquiry only — not a confirmed order. Please share current batch photos, availability, delivery charge and dispatch.`;
  return `https://wa.me/${CATALOGUE_WHATSAPP}?text=${encodeURIComponent(msg)}`;
}

export type BagOrderLine = {
  name: string;
  category: string;
  unit: string;
  qty: number;
  listed: string;
  line: string;
  minPrice: number;
  maxPrice: number;
  hasRange: boolean;
};

export function buildBagWhatsApp(
  items: BagOrderLine[],
  extra?: { name?: string; place?: string; notes?: string }
) {
  const rows = items.filter((i) => i.qty > 0);
  const lines = rows.map((item, i) => {
    return `${i + 1}. Product: ${item.name}
   Category: ${item.category}
   Quantity: ${item.qty} ${item.unit}
   Listed price: ${item.listed}
   Listed line: ${item.line}`;
  });
  const minTotal = rows.reduce((s, i) => s + i.minPrice * i.qty, 0);
  const maxTotal = rows.reduce((s, i) => s + i.maxPrice * i.qty, 0);
  const hasRange = rows.some((i) => i.hasRange);
  const total = hasRange ? `₹${minTotal}–₹${maxTotal}` : `₹${minTotal}`;

  const who = [
    extra?.name?.trim() ? `Name: ${extra.name.trim()}` : "",
    extra?.place?.trim() ? `Place: ${extra.place.trim()}` : "",
    extra?.notes?.trim() ? `Notes: ${extra.notes.trim()}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const msg = `Hello Midhula Farm Hut, I would like to place an enquiry.

ENQUIRY LIST (listed rates; the farm confirms the live batch and final rate)

${lines.join("\n\n")}

ESTIMATED TOTAL at listed rates: ${total}
${who ? `\n${who}\n` : ""}
This is an enquiry only — not a confirmed order. Please share current batch photos, availability, delivery charge and the next dispatch.`;

  return `https://wa.me/${CATALOGUE_WHATSAPP}?text=${encodeURIComponent(msg)}`;
}

export function searchProducts(q: string, list: CatalogueProduct[] = CATALOGUE_PRODUCTS) {
  return rankProducts(list, q);
}
