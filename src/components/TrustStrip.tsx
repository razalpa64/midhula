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
              <span className="whitespace-nowrap text-[15px] font-medium tracking-[-0.02em] text-white/90 sm:text-lg">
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

      {/* Compact Mobile 2-Up / Desktop 5-Column Credential Strip */}
      <div className="mx-auto max-w-[1380px] px-4 pt-8 sm:px-6 sm:pt-12 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-2 gap-x-5 gap-y-6 border-b border-[var(--border-subtle)] pb-8 sm:gap-x-8 sm:pb-12 lg:grid-cols-5">
            {TRUST_HIGHLIGHTS.map((item, idx) => (
              <div
                key={item.id}
                className={`flex flex-col ${
                  idx === TRUST_HIGHLIGHTS.length - 1
                    ? "col-span-2 lg:col-span-1"
                    : ""
                }`}
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                  {item.label}
                </span>
                <p className="mt-1.5 text-base font-semibold tracking-[-0.025em] text-[var(--text-main)] sm:mt-2 sm:text-xl">
                  {item.value}
                </p>
                <p className="mt-1 text-xs leading-snug text-[var(--text-muted)] sm:mt-1.5 sm:leading-relaxed">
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
