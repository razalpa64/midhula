import Image from "next/image";
import { BRAND_INFO, DELIVERY_STEPS } from "@/data/farmData";
import { WhatsAppIcon } from "./Icons";
import { CornerFillet, Reveal, ShapePillLink } from "./ShapeUI";

export function DeliverySection() {
  return (
    <section
      id="delivery"
      className="scroll-mt-24 px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-[1380px]">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left: Process Steps */}
          <Reveal className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
              (04) — Delivery &amp; Enquiries
            </p>
            <h2 className="mt-2.5 text-[clamp(2.2rem,4.5vw,4.1rem)] font-medium leading-[0.97] tracking-[-0.04em] text-[var(--text-main)]">
              How live fish{" "}
              <span className="font-serif italic font-normal">enquiries</span>{" "}
              work
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-muted)]">
              Every live fish dispatch is coordinated personally with the farm
              so you know exact batch availability, packing dates, and courier
              options before paying.
            </p>

            <ol className="mt-9 space-y-3.5">
              {DELIVERY_STEPS.map((step) => (
                <li
                  key={step.stepNumber}
                  className="group flex gap-5 rounded-[24px] border border-[var(--border-subtle)] bg-[var(--surface-card)] p-5 transition-all duration-400 ease-shape hover:-translate-y-0.5 hover:border-[#d0ff71] sm:p-6"
                >
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--surface-muted)] font-mono text-sm font-bold text-[var(--text-main)] transition-colors duration-400 group-hover:bg-[#d0ff71] group-hover:text-[#0b0d0c]">
                    {step.stepNumber}
                  </span>
                  <div>
                    <h3 className="text-xl font-medium tracking-[-0.025em] text-[var(--text-main)]">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-muted)]">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            {/* Transparent Dispatch Policy Note */}
            <div className="mt-6 rounded-[26px] border border-[var(--border-subtle)] bg-[var(--surface-muted)]/75 p-6">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-main)]">
                Dispatch &amp; Courier Transparency
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                {BRAND_INFO.shippingNote}
              </p>
              <div className="mt-5">
                <ShapePillLink
                  href={BRAND_INFO.defaultWhatsappUrl}
                  label="Check Courier & Availability on WhatsApp"
                  variant="obsidian"
                  external
                  cursorText="CHAT ↗"
                  icon={<WhatsAppIcon className="h-4 w-4" />}
                />
              </div>
            </div>
          </Reveal>

          {/* Right: Oxygen Packing Visual Card with Inverted Cutout */}
          <Reveal delay={120} className="lg:col-span-5">
            <div className="group overflow-hidden rounded-[30px] border border-[var(--border-subtle)] bg-[var(--surface-card)] p-3">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[22px] bg-[#0b0d0c]">
                <Image
                  src="/images/previews/oxygen-packing.jpg"
                  alt="Representative visual of sealed oxygenated live fish transport bags inside a cushioned insulated courier box"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="dual-wipe-base object-cover"
                />
                {/* Top-Right Concave Inverted Corner Cutout */}
                <div className="absolute right-0 top-0 z-10">
                  <div className="relative flex items-center gap-2 rounded-bl-[20px] bg-[var(--surface-card)] pb-2.5 pl-4 pr-3 pt-2 transition-colors duration-450">
                    <CornerFillet
                      size={18}
                      fill="var(--surface-card)"
                      className="absolute -left-[18px] top-0 rotate-90"
                    />
                    <CornerFillet
                      size={18}
                      fill="var(--surface-card)"
                      className="absolute -bottom-[18px] right-0 rotate-90"
                    />
                    <span className="h-2 w-2 rounded-full bg-[#d0ff71] ring-1 ring-black/20" />
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-main)]">
                      Oxygen-Packed
                    </span>
                  </div>
                </div>
                <span className="absolute bottom-3 left-3 rounded-full border border-white/20 bg-black/60 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-white/90 backdrop-blur-md">
                  Representative Oxygen-Packing Visual
                </span>
              </div>

              <div className="p-5">
                <p className="text-2xl font-medium tracking-[-0.03em] text-[var(--text-main)]">
                  Oxygen-Packed Live Fish Dispatch
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                  Serving local pick-ups in Thrissur as well as Kerala and
                  All-India live fish courier orders after stock confirmation.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
