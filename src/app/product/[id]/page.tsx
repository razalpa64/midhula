import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/shop/ProductDetail";
import { PublicShell } from "@/components/PublicShell";
import { CATALOGUE_PRODUCTS, formatPrice, productById, relatedProducts } from "@/lib/catalogue";
import { SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return CATALOGUE_PRODUCTS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = productById(id);
  if (!product) return { title: "Product not found" };
  const title = `${product.name} · ${product.category}`;
  const description = `${product.name} from Midhula Farm Hut, Thrissur. Listed at ${formatPrice(
    product
  )}. Confirm the current batch and dispatch on WhatsApp before you pay.`;
  return {
    title,
    description,
    alternates: { canonical: `/product/${product.id}` },
    openGraph: {
      title: `${product.name} — Midhula Farm Hut`,
      description,
      url: `/product/${product.id}`,
      images: product.images[0] ? [{ url: product.images[0], alt: product.name }] : undefined,
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = productById(id);
  if (!product) notFound();
  // Listed prices only. No availability or stock claim: the batch is confirmed on WhatsApp.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.images.map((src) => `${SITE_URL}${src}`),
    category: product.category,
    brand: { "@type": "Brand", name: "Midhula Farm Hut" },
    offers: product.hasRange
      ? {
          "@type": "AggregateOffer",
          priceCurrency: "INR",
          lowPrice: product.minPrice,
          highPrice: product.maxPrice,
          url: `${SITE_URL}/product/${product.id}`,
        }
      : {
          "@type": "Offer",
          priceCurrency: "INR",
          price: product.price,
          url: `${SITE_URL}/product/${product.id}`,
        },
  };
  return (
    <PublicShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main id="main-content">
        <ProductDetail product={product} related={relatedProducts(product)} />
      </main>
    </PublicShell>
  );
}
