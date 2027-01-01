import type { Metadata } from "next";
import { BRAND_INFO } from "@/data/farmData";
import { COMPATIBILITY_LABEL, speciesCareFor } from "@/data/speciesCare";
import type { CatalogueCategory, CatalogueProduct } from "@/lib/catalogue";
import { formatPrice } from "@/lib/catalogue";
import { SITE_URL } from "@/lib/site";

// Shared SEO helpers. Every string here is built from catalogue data, farm facts in farmData.ts,
// or sourced species care. Nothing is invented: no reviews, stock, offers or online checkout.

export const DEFAULT_OG_IMAGE = "/images/generated/hero-wander.jpg";
const DEFAULT_OG_ALT = "Midhula Farm Hut ponds in Nooluvally, Thrissur, Kerala";

// The root has no trailing slash, matching the canonical URL Next.js writes for "/".
export function absoluteUrl(path: string): string {
  return path === "/" ? SITE_URL : `${SITE_URL}${path}`;
}

/** Trim to a sentence-friendly length for meta descriptions (about 155 characters). */
export function clip(text: string, max = 155): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const at = cut.lastIndexOf(" ");
  return `${(at > 60 ? cut.slice(0, at) : cut).replace(/[ ,;:.–-]+$/, "")}…`;
}

/** JSON-LD string with "<" escaped so content can never close the script tag. */
export function jsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/** Page metadata with its own canonical, Open Graph and Twitter fields. Pass `noindex` for private pages. */
export function pageMetadata({
  title,
  description,
  path,
  image,
  imageAlt,
  noindex = false,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  noindex?: boolean;
}): Metadata {
  const desc = clip(description);
  const img = image ?? DEFAULT_OG_IMAGE;
  const alt = imageAlt ?? (image ? title : DEFAULT_OG_ALT);
  return {
    title,
    description: desc,
    alternates: { canonical: path },
    robots: noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      title,
      description: desc,
      url: path,
      type: "website",
      locale: "en_IN",
      siteName: "Midhula Farm Hut",
      images: [{ url: img, alt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: desc,
      images: [img],
    },
  };
}

/** Alt text for a product photo. Category photos are labelled so they are not read as this batch. */
export function productImageAlt(p: CatalogueProduct): string {
  return p.imageKind === "catalog-match" ? p.name : `${p.name} (category photo, ${p.category})`;
}

/** Original product summary from verified data: listed rate, species facts where sourced, and the WhatsApp step. */
export function productSummary(p: CatalogueProduct): string {
  const care = speciesCareFor(p.categorySlug);
  const place = `from Midhula Farm Hut, Nooluvally, Chembuchira, Thrissur`;
  const base = `${p.name} is listed at ${formatPrice(p)} ${place}.`;
  const species = care
    ? `${care.species}. Adult size: ${care.adultSize}. ${care.temperament}`
    : "Species details for this variety are confirmed with the farm on WhatsApp.";
  return `${base} ${species} Live batch, photos and dispatch are confirmed on WhatsApp before you pay.`;
}

export function productMetaDescription(p: CatalogueProduct): string {
  const care = speciesCareFor(p.categorySlug);
  const detail = care ? `${COMPATIBILITY_LABEL[care.compatibility]}.` : "Species details are confirmed with the farm.";
  return clip(
    `${p.name}, listed at ${formatPrice(p)}, from Midhula Farm Hut in Thrissur, Kerala. ${detail} Batch and dispatch are confirmed on WhatsApp.`
  );
}

export function productJsonLd(p: CatalogueProduct) {
  const url = absoluteUrl(`/product/${p.id}`);
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: productSummary(p),
    url,
    image: p.images.map((src) => absoluteUrl(src)),
    category: p.category,
    brand: { "@type": "Brand", name: BRAND_INFO.name },
    // Listed prices only. No availability, stock, rating or review is claimed. The batch is confirmed on WhatsApp.
    offers: p.hasRange
      ? {
          "@type": "AggregateOffer",
          priceCurrency: "INR",
          lowPrice: p.minPrice,
          highPrice: p.maxPrice,
          offerCount: 1,
          url,
        }
      : {
          "@type": "Offer",
          priceCurrency: "INR",
          price: p.price,
          url,
        },
  };
}

// Public category copy. The catalogue's own category descriptions contain internal notes, so they are not shown.
const CATEGORY_COPY: Record<string, string> = {
  swordtails: "Farm-bred swordtails from Nooluvally, Chembuchira, Thrissur.",
  platies: "Farm-bred platies from Nooluvally, Chembuchira, Thrissur.",
  guppies: "Farm-bred fancy guppy lines from Nooluvally, Chembuchira, Thrissur.",
  zebra: "Zebra danios from the farm list.",
  "whailtale-zebra": "WHAILTALE ZEBRA varieties from the farm list.",
  betta: "Betta varieties from the farm list. Some lines are quoted as a price range.",
  "polar-parrot-fish": "Polar parrot fish from the farm list.",
  "zebra-convict": "Zebra convict pairs from the farm list.",
  "green-terror": "Green terror from the farm list.",
  "red-jewel": "Red jewel from the farm list.",
  angel: "Angelfish from the farm list, quoted as a price range.",
  shrimps: "Freshwater ornamental shrimp from the farm list.",
  "cray-fish": "Crayfish from the farm list.",
  "water-plants": "Aquarium plants from the farm list, sold per pack.",
  "fish-food": "Fish food packs from the farm list, including Artemia flakes and capsules.",
  "other-accessories": "Farm accessories from the farm list, including a Moina net.",
};

function unitPhrase(products: CatalogueProduct[]): string {
  const units = [...new Set(products.map((p) => p.unit))];
  if (units.length === 1) return `Sold per ${units[0]}.`;
  return "Sold per listed unit.";
}

export function categoryTitle(cat: CatalogueCategory): string {
  return `${cat.title} from Thrissur, Kerala`;
}

export function categoryDescription(cat: CatalogueCategory, products: CatalogueProduct[]): string {
  const care = speciesCareFor(cat.slug);
  const base = CATEGORY_COPY[cat.slug] ?? `${cat.title} from the farm list.`;
  const count = `${products.length} listed ${products.length === 1 ? "variety" : "varieties"}.`;
  const tail = care ? `Species: ${care.species}.` : "Species facts are confirmed with the farm on WhatsApp.";
  return clip(`${base} ${count} ${unitPhrase(products)} ${tail}`);
}

export function categoryIntro(cat: CatalogueCategory, products: CatalogueProduct[]): string {
  return `${CATEGORY_COPY[cat.slug] ?? `${cat.title} from the farm list.`} ${unitPhrase(products)}`;
}

/** Sitemap and internal-link paths for every public page. Wishlist, admin and audit are excluded. */
export const STATIC_PUBLIC_PATHS = [
  "/",
  "/about",
  "/guides",
  "/contact",
  "/faq",
  "/reviews",
  "/shipping",
  "/returns",
  "/privacy",
  "/terms",
] as const;
