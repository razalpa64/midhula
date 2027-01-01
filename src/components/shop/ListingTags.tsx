import { speciesCareFor, COMPATIBILITY_LABEL } from "@/data/speciesCare";
import { STOCK_STATUS_LABEL, type CatalogueProduct } from "@/lib/catalogue";

// Status and tank-type tags shown beside listings. Status is "Enquire" for every product until
// the farm supplies per-batch stock. Opening WhatsApp is not a stock check.
export function ListingTags({ product, className = "" }: { product: CatalogueProduct; className?: string }) {
  const care = speciesCareFor(product.categorySlug);
  return (
    <div className={`flex flex-wrap gap-1 ${className}`}>
      <span
        title="Batch is confirmed on WhatsApp. This is not a stock count."
        className="rounded-full bg-soft px-2 py-0.5 text-[10px] font-semibold text-navy"
      >
        {STOCK_STATUS_LABEL}
      </span>
      {care ? (
        <span className="rounded-full border border-line px-2 py-0.5 text-[10px] font-semibold text-muted">
          {COMPATIBILITY_LABEL[care.compatibility]}
        </span>
      ) : null}
    </div>
  );
}
