"use client";

export function CtaBand({ onBrowseFeeds }: { onBrowseFeeds?: () => void }) {
  return (
    <section className="mx-auto max-w-[1180px] px-5 py-6 md:px-8">
      <div className="grid gap-4 md:grid-cols-3">
        <div className="flex min-h-[280px] flex-col justify-between rounded-[28px] bg-card p-8">
          <div>
            <h2 className="font-display text-2xl font-extrabold tracking-tight">Live feeds & cultures</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Moina starter cultures, Artemia capsules and Spirulina flakes —
              the same food that colours our own fry rooms.
            </p>
          </div>
          <a
            href="#collection"
            className="mt-6 inline-flex w-fit rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white"
            onClick={(e) => {
              e.preventDefault();
              onBrowseFeeds?.();
            }}
          >
            Browse all feeds
          </a>
        </div>

        <a href="#collection" className="group relative min-h-[280px] overflow-hidden rounded-[28px] transition-transform duration-500 hover:-translate-y-1">
          <img
            src="/images/previews/oxygen-packing.jpg"
            alt="Oxygen-packed live fish dispatch"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6 text-white">
            <h3 className="font-display text-xl font-bold">Oxygen dispatch</h3>
            <p className="mt-1 text-sm text-white/85">
              Kerala & all-India courier. Batch photos before you pay.
            </p>
          </div>
        </a>

        <a href="#story" className="group relative min-h-[280px] overflow-hidden rounded-[28px] transition-transform duration-500 hover:-translate-y-1">
          <img
            src="/images/generated/hero-v2-farm.jpg"
            alt="Midhula Farm Hut breeding ponds at dawn"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6 text-white">
            <h3 className="font-display text-xl font-bold">Nooluvally farm</h3>
            <p className="mt-1 text-sm text-white/85">
              Walk the ponds, meet the founder, see the next batch.
            </p>
          </div>
        </a>
      </div>
    </section>
  );
}
