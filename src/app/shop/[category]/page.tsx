import { notFound } from "next/navigation";
import { ShopBrowser } from "@/components/shop/ShopBrowser";
import { ShopChrome } from "@/components/shop/ShopChrome";
import { Footer } from "@/components/Footer";
import { CATALOGUE_CATEGORIES, CATALOGUE_PRODUCTS } from "@/lib/catalogue";

export function generateStaticParams() {
  return CATALOGUE_CATEGORIES.map((c) => ({ category: c.slug }));
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const cat = CATALOGUE_CATEGORIES.find((c) => c.slug === category);
  if (!cat) notFound();
  return (
    <div className="min-h-screen bg-page">
      <ShopChrome />
      <section className="mx-auto max-w-[1200px] px-4 pt-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">Category</p>
        <h1 className="mt-1 font-display text-3xl font-extrabold">{cat.title}</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted">{cat.description}</p>
        <p className="mt-1 text-xs text-muted">{cat.productCount} products</p>
      </section>
      <ShopBrowser
        products={CATALOGUE_PRODUCTS}
        categories={CATALOGUE_CATEGORIES}
        initialCategory={category}
      />
      <Footer />
    </div>
  );
}
