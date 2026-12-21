import { MARQUEE_ITEMS, TRUST_HIGHLIGHTS } from "@/data/farmData";
import { Reveal } from "./ShapeUI";

export function TrustStrip() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <section aria-label="Verified Farm Credentials" className="pb-10 pt-2 sm:pb-16">
      {/* Infinite Agency Marquee Band */}
      <div className="marquee-wrapper relative overflow-hidden border-y border-[var(--border-subtle)] bg-[#0b0d0c] py-5 text-[#f4f5f2]">
        <div className="animate-shape-marquee flex w-max items-center gap-12 pr-12">
          {repeated.map((label, index) => (
            <div
              key={`${label}-${index}`}
              className="flex shrink-0 items-center gap-12"
            >
              <span className="whitespace-nowrap text-lg font-medium tracking-[-0.02em] text-white/90 sm:text-xl">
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

      {/* Calm Open Typographic Credential Strip (No heavy boxed cards) */}
      <div className="mx-auto max-w-[1380px] px-4 pt-14 sm:px-6 sm:pt-20 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-x-8 gap-y-10 border-b border-[var(--border-subtle)] pb-14 sm:grid-cols-2 lg:grid-cols-5 lg:pb-20">
            {TRUST_HIGHLIGHTS.map((item) => (
              <div key={item.id} className="flex flex-col">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  {item.label}
                </span>
                <p className="mt-3 text-xl font-semibold tracking-[-0.03em] text-[var(--text-main)] sm:text-[22px]">
                  {item.value}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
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
