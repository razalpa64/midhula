import { MARQUEE_ITEMS, TRUST_HIGHLIGHTS } from "@/data/farmData";
import { Reveal } from "./ShapeUI";

export function TrustStrip() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <section aria-label="Verified Farm Credentials" className="pb-12 pt-2 sm:pb-20">
      {/* Infinite Agency Marquee Band */}
      <div className="marquee-wrapper relative overflow-hidden border-y border-[var(--border-subtle)] bg-[#0b0d0c] py-4 text-[#f4f5f2] sm:py-5">
        <div className="animate-shape-marquee flex w-max items-center gap-10 pr-10">
          {repeated.map((label, index) => (
            <div
              key={`${label}-${index}`}
              className="flex shrink-0 items-center gap-10"
            >
              <span className="whitespace-nowrap text-base font-medium tracking-[-0.02em] text-white/90 sm:text-xl">
                {label}
              </span>
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 rounded-full bg-[#d0ff71]"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Crisp Editorial Credential Grid */}
      <div className="mx-auto max-w-[1440px] px-3 pt-8 sm:px-5 sm:pt-12">
        <Reveal>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {TRUST_HIGHLIGHTS.map((item, idx) => (
              <div
                key={item.id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-[24px] border border-[var(--border-subtle)] bg-[var(--surface-card)] p-5 transition-all duration-500 ease-shape hover:-translate-y-1 hover:border-[#d0ff71]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                    {item.label}
                  </span>
                  <span className="font-mono text-[10px] text-[var(--text-muted)] transition-colors group-hover:text-[var(--text-main)]">
                    0{idx + 1}
                  </span>
                </div>
                <p className="mt-4 text-xl font-semibold tracking-[-0.03em] text-[var(--text-main)] sm:text-[22px]">
                  {item.value}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                  {item.detail}
                </p>
                <span
                  aria-hidden="true"
                  className="mt-4 h-[2px] w-8 origin-left rounded-full bg-[var(--border-strong)] transition-all duration-500 ease-shape group-hover:w-full group-hover:bg-[#d0ff71]"
                />
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
