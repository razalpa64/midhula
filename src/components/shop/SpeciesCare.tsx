import { speciesCareFor, COMPATIBILITY_LABEL } from "@/data/speciesCare";
import type { CatalogueProduct } from "@/lib/catalogue";

// Species-level care beside a listing. Adult size, temperament and tank needs describe the species.
// Sex and batch health for this listing come from the farm on WhatsApp.
export function SpeciesCare({ product }: { product: CatalogueProduct }) {
  const care = speciesCareFor(product.categorySlug);
  if (!care) {
    return (
      <div className="rounded-2xl border border-line bg-surface p-3 text-[12px] leading-relaxed text-muted">
        <p className="font-semibold text-ink">Species care</p>
        <p className="mt-1">
          Not confirmed for this category yet. Ask the farm on WhatsApp for adult size, temperament,
          tank needs and sex before you buy.
        </p>
      </div>
    );
  }
  const isPair = product.unit === "pair";
  return (
    <div className="rounded-2xl border border-line bg-surface p-3 text-[12px] leading-relaxed">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-semibold text-ink">Species care · {care.species}</p>
        <span className="rounded-full bg-soft px-2 py-0.5 text-[10px] font-semibold text-navy">
          {COMPATIBILITY_LABEL[care.compatibility]}
        </span>
      </div>
      <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1.5 text-muted">
        <dt className="font-semibold text-ink">Adult size</dt>
        <dd>{care.adultSize}</dd>
        <dt className="font-semibold text-ink">Temperament</dt>
        <dd>{care.temperament}</dd>
        <dt className="font-semibold text-ink">Tank</dt>
        <dd>{care.tankMinimum}</dd>
        <dt className="font-semibold text-ink">Sex and groups</dt>
        <dd>{care.grouping}</dd>
        <dt className="font-semibold text-ink">Sex in this batch</dt>
        <dd>Not listed. Confirm with the farm on WhatsApp before you buy.</dd>
        <dt className="font-semibold text-ink">Quantity</dt>
        <dd>Sold per {product.unit}. Choose how many in your bag.</dd>
      </dl>
      {isPair && care.compatibility === "keep-alone" ? (
        <p className="mt-2 font-semibold text-navy">
          Sold per pair: ask the farm to confirm it is a male and female pair. Two males cannot share a tank.
        </p>
      ) : null}
      <p className="mt-2 text-muted">{care.compatibilityNote}</p>
      <p className="mt-2 text-[10px] leading-relaxed text-fog">
        Species guide from:{" "}
        {care.sources.map((s, i) => (
          <span key={s.url}>
            {i > 0 ? " · " : ""}
            <a href={s.url} target="_blank" rel="noreferrer" className="underline">
              {s.label}
            </a>
          </span>
        ))}
        . Batch details come from the farm.
      </p>
    </div>
  );
}
