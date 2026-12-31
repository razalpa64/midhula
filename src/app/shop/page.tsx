import { ShopBrowser } from "@/components/shop/ShopBrowser";
import { ShopChrome } from "@/components/shop/ShopChrome";
import { Footer } from "@/components/Footer";
import { CATALOGUE_CATEGORIES, CATALOGUE_PRODUCTS } from "@/lib/catalogue";

export default function ShopPage() {
  return (
    <div className="min-h-screen bg-page">
      <ShopChrome />
      <ShopBrowser products={CATALOGUE_PRODUCTS} categories={CATALOGUE_CATEGORIES} />
      <Footer />
    </div>
  );
}
