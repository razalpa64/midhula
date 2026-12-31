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
  return (
    <PublicShell>
      <main id="main-content">
        <ProductDetail product={product} related={relatedProducts(product)} />
      </main>
    </PublicShell>
  );
}
