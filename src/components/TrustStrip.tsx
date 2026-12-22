import { MARQUEE_ITEMS, TRUST_HIGHLIGHTS } from "@/data/farmData";
import { Reveal } from "./ShapeUI";

export function TrustStrip() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <section aria-label="Verified Farm Credentials" className="pb-4 pt-1 sm:pb-6">
      {/* Infinite Agency Marquee Band */}
      <div className="marquee-wrapper relative overflow-hidden border-y border-[var(--border-subtle)] bg-[#0b0d0c] py-3.5 text-[#f4f5f2] sm:py-4">
        <div className="animate-shape-marquee flex w-max items-center gap-8 pr-8 sm:gap-12 sm:pr-12">
          {repeated.map((label, index) => (
            <div
              key={`${label}-${index}`}
              className="flex shrink-0 items-center gap-8 sm:gap-12"
            >
              <span className="whitespace-nowrap text-[14px] font-medium tracking-[-0.02em] text-white/90 sm:text-lg">
                {label}
              </span>
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[#d0ff71]"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Neat Mobile 2-Up Card Tiles / Open Desktop 5-Column Hairline Strip */}
      <div className="mx-auto max-w-[1380px] px-4 pt-6 sm:px-6 sm:pt-12 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-2 gap-2.5 sm:gap-x-8 sm:gap-y-6 lg:grid-cols-5 lg:border-b lg:border-[var(--border-subtle)] lg:pb-12">
            {TRUST_HIGHLIGHTS.map((item, idx) => (
              <div
                key={item.id}
                className={`flex flex-col rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-3.5 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 ${
                  idx === TRUST_HIGHLIGHTS.length - 1
                    ? "col-span-2 lg:col-span-1"
                    : ""
                }`}
              >
                <span className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--text-muted)]">
                  {item.label}
                </span>
                <p className="mt-1.5 text-[15px] font-semibold leading-tight tracking-[-0.02em] text-[var(--text-main)] sm:mt-2 sm:text-xl">
                  {item.value}
                </p>
                <p className="mt-1 line-clamp-2 text-xs leading-snug text-[var(--text-muted)] sm:mt-1.5 sm:line-clamp-none sm:leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
