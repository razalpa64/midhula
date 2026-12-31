import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/shop/ProductDetail";
import { ShopChrome } from "@/components/shop/ShopChrome";
import { Footer } from "@/components/Footer";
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
    <div className="min-h-screen bg-page">
      <ShopChrome />
      <ProductDetail product={product} related={relatedProducts(product)} />
      <Footer />
    </div>
  );
}
