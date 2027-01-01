import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/shop/ProductDetail";
import { PublicShell } from "@/components/PublicShell";
import { CATALOGUE_PRODUCTS, productById, relatedProducts } from "@/lib/catalogue";
import {
  breadcrumbJsonLd,
  jsonLd,
  pageMetadata,
  productImageAlt,
  productJsonLd,
  productMetaDescription,
} from "@/lib/seo";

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
  if (!product) return { title: "Product not found", robots: { index: false, follow: false } };
  const image = product.images[0];
  return pageMetadata({
    title: `${product.name} · ${product.category}`,
    description: productMetaDescription(product),
    path: `/product/${product.id}`,
    image,
    imageAlt: image ? productImageAlt(product) : undefined,
  });
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = productById(id);
  if (!product) notFound();
  const crumbs = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: product.category, path: `/shop/${product.categorySlug}` },
    { name: product.name, path: `/product/${product.id}` },
  ]);
  return (
    <PublicShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(productJsonLd(product)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(crumbs) }} />
      <main id="main-content">
        <ProductDetail product={product} related={relatedProducts(product)} />
      </main>
    </PublicShell>
  );
}
