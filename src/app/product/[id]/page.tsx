import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/shop/ProductDetail";
import { PublicShell } from "@/components/PublicShell";
import { CATALOGUE_PRODUCTS, productById, relatedProducts } from "@/lib/catalogue";

export function generateStaticParams() {
  return CATALOGUE_PRODUCTS.map((p) => ({ id: p.id }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = productById(id);
  if (!product) notFound();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.images,
    brand: { "@type": "Brand", name: "Midhula Farm Hut" },
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: product.minPrice,
      availability: "https://schema.org/LimitedAvailability",
      url: `/product/${product.id}`,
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
