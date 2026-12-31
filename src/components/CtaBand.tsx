"use client";

export function CtaBand({ onBrowseFeeds }: { onBrowseFeeds?: () => void }) {
  return (
    <section className="px-4 py-6 md:px-12 md:py-10">
      <div className="grid gap-4 md:grid-cols-3">
        <div className="flex min-h-[240px] flex-col justify-between rounded-[28px] bg-card p-7 md:min-h-[300px] md:p-8">
          <div>
            <h2 className="font-serif text-2xl leading-tight md:text-3xl">Live feeds & cultures</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">
              Moina starter cultures, Artemia capsules and Spirulina flakes — the same food that colours our own fry rooms.
            </p>
          </div>
          <a
            href="#collection"
            className="mt-6 inline-flex min-h-11 w-fit items-center rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-page"
            onClick={(e) => {
              e.preventDefault();
              onBrowseFeeds?.();
            }}
          >
            Browse all feeds
          </a>
        </div>

        <a
          href="#collection"
          className="group relative min-h-[240px] overflow-hidden rounded-[28px] md:min-h-[300px]"
        >
          <img
            src="/images/previews/oxygen-packing.jpg"
            alt="Oxygen-packed live fish dispatch"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6 text-page">
            <h3 className="font-serif text-2xl">Oxygen dispatch</h3>
            <p className="mt-1 text-sm text-page/80">Kerala & all-India courier. Batch photos before you pay.</p>
          </div>
        </a>

        <a
          href="#story"
          className="group relative min-h-[240px] overflow-hidden rounded-[28px] md:min-h-[300px]"
        >
          <img
            src="/images/generated/hero-v2-farm.jpg"
            alt="Midhula Farm Hut breeding ponds at dawn"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6 text-page">
            <h3 className="font-serif text-2xl">Nooluvally farm</h3>
            <p className="mt-1 text-sm text-page/80">Walk the ponds, meet the founder, see the next batch.</p>
          </div>
        </a>
      </div>
    </section>
  );
}
