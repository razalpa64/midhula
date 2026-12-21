import { TRUST_HIGHLIGHTS } from "@/data/farmData";
import { CheckIcon } from "./Icons";

export function TrustStrip() {
  return (
    <section
      aria-label="Verified Farm Credentials"
      className="bg-cream py-8 sm:py-10 border-b border-border-sand/70"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {TRUST_HIGHLIGHTS.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-border-sand bg-white/75 p-4 transition-colors hover:border-teal-mid/35"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-mono font-medium uppercase tracking-wider text-ink-muted">
                  {item.label}
                </span>
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-forest/10 text-forest">
                  <CheckIcon className="h-3 w-3" />
                </span>
              </div>
              <p className="mt-2 font-serif text-lg font-semibold text-teal-abyss">
                {item.value}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
