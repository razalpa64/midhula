import Image from "next/image";
import { BRAND_INFO, DELIVERY_STEPS } from "@/data/farmData";
import { ArrowRightIcon, WhatsAppIcon } from "./Icons";

export function DeliverySection() {
  return (
    <section
      id="delivery"
      className="scroll-mt-20 bg-cream py-16 sm:py-24 border-b border-border-sand/70"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left: Steps */}
          <div className="lg:col-span-7">
            <p className="text-xs font-mono font-medium uppercase tracking-widest text-coral">
              Delivery &amp; Enquiries
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-teal-abyss sm:text-4xl">
              How Live Fish Enquiries Work
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-muted">
              Every live fish dispatch is coordinated personally with the farm
              so you know exact batch availability, packing dates, and courier
              options before paying.
            </p>

            <ol className="mt-8 space-y-4">
              {DELIVERY_STEPS.map((step) => (
                <li
                  key={step.stepNumber}
                  className="flex gap-4 rounded-2xl border border-border-sand bg-white p-5 shadow-xs"
                >
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-teal-abyss font-mono text-sm font-bold text-cream">
                    {step.stepNumber}
                  </span>
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-teal-abyss">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            {/* Transparent Dispatch Policy Note */}
            <div className="mt-6 rounded-2xl border border-teal-mid/20 bg-cream-alt/80 p-5">
              <p className="text-xs font-mono font-semibold uppercase tracking-wider text-teal-abyss">
                Dispatch &amp; Courier Transparency
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink">
                {BRAND_INFO.shippingNote}
              </p>
              <div className="mt-4">
                <a
                  href={BRAND_INFO.defaultWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-whatsapp px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-whatsapp-hover"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Check Courier &amp; Availability on WhatsApp</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right: Oxygen Packing Visual */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-border-sand bg-white p-3 shadow-sm">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-cream-alt">
                <Image
                  src="/images/previews/oxygen-packing.jpg"
                  alt="Representative visual of sealed oxygenated live fish transport bags inside a cushioned insulated courier box"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <span className="absolute bottom-3 left-3 rounded-full border border-white/25 bg-teal-abyss/85 px-3 py-1 text-[11px] font-medium text-cream backdrop-blur-sm">
                  Representative Oxygen-Packing Visual
                </span>
              </div>
              <div className="p-4">
                <p className="font-serif text-lg font-semibold text-teal-abyss">
                  Oxygen-Packed Live Fish Dispatch
                </p>
                <p className="mt-1 text-sm text-ink-muted">
                  Serving local pick-ups in Thrissur as well as Kerala and
                  All-India live fish courier orders after stock confirmation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
