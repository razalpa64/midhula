"use client";

export function CtaBand({ onBrowseFeeds }: { onBrowseFeeds?: () => void }) {
  return (
    <section className="mx-auto max-w-[1180px] px-4 py-4 md:px-8 md:py-6">
      <div className="no-scrollbar flex gap-3 overflow-x-auto pb-1 snap-x snap-mandatory md:grid md:grid-cols-3 md:overflow-visible md:pb-0">
        <div className="flex min-h-[200px] w-[85%] shrink-0 snap-start flex-col justify-between rounded-[22px] border border-line bg-surface p-5 md:min-h-[280px] md:w-auto md:rounded-[28px] md:p-8">
          <div>
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-navy" />
              Feed room
            </p>
            <h2 className="mt-3 font-display text-xl font-extrabold tracking-tight md:text-2xl">Live feeds &amp; cultures</h2>
            <p className="mt-2 text-[13px] leading-relaxed text-muted md:mt-3 md:text-sm">
              Moina starter cultures, Artemia capsules and Spirulina flakes — the same food that colours our own fry rooms.
            </p>
          </div>
          {onBrowseFeeds ? (
            <button
              type="button"
              onClick={onBrowseFeeds}
              className="mt-5 inline-flex min-h-11 w-fit items-center rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-on-navy"
            >
              Browse all feeds
            </button>
          ) : (
            <a
              href="/?cat=fish-food#shop"
              className="mt-5 inline-flex min-h-11 w-fit items-center rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-on-navy"
            >
              Browse all feeds
            </a>
          )}
        </div>

        <a
          href="#shop"
          className="group relative min-h-[200px] w-[85%] shrink-0 snap-start overflow-hidden rounded-[22px] md:min-h-[280px] md:w-auto md:rounded-[28px] md:transition-transform md:duration-500 md:hover:-translate-y-1"
        >
          <img loading="lazy" decoding="async"
            src="/images/previews/oxygen-packing.jpg"
            alt="Oxygen-packed live fish dispatch"
            className="absolute inset-0 h-full w-full object-cover md:transition-transform md:duration-700 md:group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-scrim/80 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-5 text-white md:p-6">
            <h3 className="font-display text-lg font-bold md:text-xl">Oxygen dispatch</h3>
            <p className="mt-1 text-[13px] text-white/85 md:text-sm">Kerala & all-India courier. Batch photos before you pay.</p>
          </div>
        </a>

        <a
          href="#contact"
          className="group relative min-h-[200px] w-[85%] shrink-0 snap-start overflow-hidden rounded-[22px] md:min-h-[280px] md:w-auto md:rounded-[28px] md:transition-transform md:duration-500 md:hover:-translate-y-1"
        >
          <img loading="lazy" decoding="async"
            src="/images/generated/hero-v2-farm.jpg"
            alt="Midhula Farm Hut breeding ponds at dawn"
            className="absolute inset-0 h-full w-full object-cover md:transition-transform md:duration-700 md:group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-scrim/80 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-5 text-white md:p-6">
            <h3 className="font-display text-lg font-bold md:text-xl">Nooluvally farm</h3>
            <p className="mt-1 text-[13px] text-white/85 md:text-sm">Walk the ponds, meet the founder, see the next batch.</p>
          </div>
        </a>
      </div>
    </section>
  );
}
