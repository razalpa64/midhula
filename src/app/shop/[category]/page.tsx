import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PublicShell } from "@/components/PublicShell";
import { ProductCard } from "@/components/shop/ProductCard";
import { BRAND_INFO, YOUTUBE_GUIDES } from "@/data/farmData";
import { COMPATIBILITY_LABEL, speciesCareFor } from "@/data/speciesCare";
import { CATALOGUE_CATEGORIES, productsByCategory } from "@/lib/catalogue";
import {
  absoluteUrl,
  breadcrumbJsonLd,
  categoryDescription,
  categoryIntro,
  categoryTitle,
  jsonLd,
  pageMetadata,
} from "@/lib/seo";

export function generateStaticParams() {
  return CATALOGUE_CATEGORIES.map((c) => ({ category: c.slug }));
}

function findCategory(slug: string) {
  return CATALOGUE_CATEGORIES.find((c) => c.slug === slug);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const cat = findCategory(category);
  if (!cat) return { title: "Category not found", robots: { index: false, follow: false } };
  const products = productsByCategory(cat.slug);
  return pageMetadata({
    title: categoryTitle(cat),
    description: categoryDescription(cat, products),
    path: `/shop/${cat.slug}`,
    image: cat.image,
    imageAlt: `${cat.title} from Midhula Farm Hut, Thrissur`,
  });
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const cat = findCategory(category);
  if (!cat) notFound();
  const products = productsByCategory(cat.slug);
  const care = speciesCareFor(cat.slug);
  const guides = YOUTUBE_GUIDES.filter((g) => g.categorySlugs?.includes(cat.slug));
  const crumbs = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: cat.title, path: `/shop/${cat.slug}` },
  ]);
  const list = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${cat.title} from Midhula Farm Hut`,
    numberOfItems: products.length,
    itemListElement: products.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: absoluteUrl(`/product/${p.id}`),
      name: p.name,
    })),
  };

  return (
    <PublicShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(crumbs) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(list) }} />
      <main id="main-content" className="mx-auto max-w-[1180px] px-4 py-8 md:px-8 md:py-10">
        <nav aria-label="Breadcrumb" className="text-xs text-muted">
          <ol className="flex flex-wrap items-center gap-1">
            <li>
              <Link href="/" className="underline">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">{cat.title}</li>
          </ol>
        </nav>

        <header className="mt-4 max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">
            Midhula Farm Hut · Thrissur
          </p>
          <h1 className="mt-1 font-display text-[1.75rem] font-extrabold leading-tight tracking-tight md:text-4xl">
            {cat.title}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">{categoryIntro(cat, products)}</p>
          <p className="mt-2 text-sm text-muted">{products.length} listed {products.length === 1 ? "variety" : "varieties"}. Live batch and dispatch are confirmed on WhatsApp.</p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <Link
              href={`/?cat=${cat.slug}#shop`}
              className="inline-flex min-h-11 items-center rounded-full bg-navy px-5 text-sm font-semibold text-on-navy"
            >
              Filter in the shop
            </Link>
            <a
              href={BRAND_INFO.defaultWhatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center rounded-full border border-line bg-surface px-5 text-sm font-semibold text-navy"
            >
              Ask on WhatsApp
            </a>
          </div>
        </header>

        <section aria-labelledby="species-heading" className="mt-8 rounded-2xl border border-line bg-surface p-4 md:p-6">
          <h2 id="species-heading" className="font-display text-lg font-extrabold">
            Species care
          </h2>
          {care ? (
            <>
              <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm leading-relaxed text-muted">
                <dt className="font-semibold text-ink">Species</dt>
                <dd>{care.species}</dd>
                <dt className="font-semibold text-ink">Adult size</dt>
                <dd>{care.adultSize}</dd>
                <dt className="font-semibold text-ink">Temperament</dt>
                <dd>{care.temperament}</dd>
                <dt className="font-semibold text-ink">Tank</dt>
                <dd>{care.tankMinimum}</dd>
                <dt className="font-semibold text-ink">Sex and groups</dt>
                <dd>{care.grouping}</dd>
                <dt className="font-semibold text-ink">Community</dt>
                <dd>
                  {COMPATIBILITY_LABEL[care.compatibility]}. {care.compatibilityNote}
                </dd>
              </dl>
              <p className="mt-4 text-xs leading-relaxed text-muted">
                Species guide from:{" "}
                {care.sources.map((s, i) => (
                  <span key={s.url}>
                    {i > 0 ? " · " : ""}
                    <a href={s.url} target="_blank" rel="noreferrer" className="underline">
                      {s.label}
                    </a>
                  </span>
                ))}
                . Sex, size and health of each batch come from the farm.
              </p>
            </>
          ) : (
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Species facts for {cat.title} are not sourced yet. Ask the farm on WhatsApp for adult size, temperament,
              tank needs and sex before you buy.
            </p>
          )}
        </section>

        <section aria-labelledby="varieties-heading" className="mt-10">
          <h2 id="varieties-heading" className="font-display text-xl font-extrabold md:text-2xl">
            {cat.title} varieties
          </h2>
          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {guides.length > 0 ? (
          <section aria-labelledby="guides-heading" className="mt-12">
            <h2 id="guides-heading" className="font-display text-xl font-extrabold md:text-2xl">
              Malayalam guides for {cat.title}
            </h2>
            <ul className="mt-4 grid gap-3 md:grid-cols-2">
              {guides.map((guide) => (
                <li key={guide.id} className="rounded-2xl border border-line bg-surface p-4">
                  <p className="font-display text-[15px] font-bold leading-snug">{guide.title}</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-muted">{guide.summary}</p>
                  <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs font-semibold text-navy">
                    <Link href={`/guides#${guide.id}`} className="underline">
                      Guide details
                    </Link>
                    <a href={guide.url} target="_blank" rel="noreferrer" className="underline">
                      Watch on YouTube
                    </a>
                  </p>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <p className="mt-12 text-xs leading-relaxed text-muted">
          Listed rates are from the farm list and are not a stock count. Delivery is quoted with your batch.{" "}
          <Link href="/shipping" className="underline">
            Dispatch and delivery
          </Link>
          {" · "}
          <Link href="/faq" className="underline">
            FAQ
          </Link>
        </p>
      </main>
    </PublicShell>
  );
}
