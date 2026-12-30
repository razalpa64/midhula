"use client";

import { BRAND_INFO } from "@/data/farmData";
import { EASE, IconFish, IconPhone, IconWhatsApp, Magnetic, Reveal } from "./ui";

export function CtaBand() {
  return (
    <section className="relative px-4 py-10 md:px-8">
      <Reveal>
        <div className="relative mx-auto max-w-[1440px] overflow-hidden rounded-[2.5rem] bg-lime px-6 py-20 text-abyss md:py-28">
          <div className="dots-grid absolute inset-0 opacity-[0.35] [background-image:radial-gradient(rgba(6,9,7,0.25)_1px,transparent_1.4px)]" />
          <div className="pointer-events-none absolute -right-16 -top-16 size-72 rounded-full border-[22px] border-abyss/10" />
          <div className="pointer-events-none absolute -bottom-20 -left-10 size-64 rounded-full bg-abyss/10 blur-2xl" />

          <div className="relative grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.24em] text-abyss/70">
                <span>11</span>
                <span className="h-px w-10 bg-abyss/40" />
                <span>Ready when you are</span>
              </div>
              <h2 className="mt-6 font-display text-[clamp(2.8rem,7vw,6rem)] font-black uppercase leading-[0.92] tracking-[-0.02em]">
                Bring the
                <br />
                pond <span className="font-serif italic font-normal normal-case tracking-normal">home.</span>
              </h2>
              <p className="mt-6 max-w-lg text-base font-medium leading-relaxed text-abyss/75 md:text-lg">
                Send your enquiry list or just say hello — batch photos, honest
                prices and dispatch days, straight from Nooluvally.
              </p>
            </div>

            <div className="flex flex-col gap-4 lg:col-span-4">
              <Magnetic className="self-start">
                <a
                  href={BRAND_INFO.defaultWhatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 rounded-full bg-abyss px-8 py-5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-lime transition-shadow duration-300 hover:shadow-[0_20px_60px_-15px_rgba(6,9,7,0.5)]"
                >
                  <IconWhatsApp className="size-4" />
                  WhatsApp the farm
                </a>
              </Magnetic>
              <Magnetic className="self-start">
                <a
                  href={BRAND_INFO.primaryPhoneHref}
                  className="flex items-center gap-3 rounded-full border-2 border-abyss/25 px-8 py-5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-abyss transition-colors duration-300 hover:border-abyss"
                >
                  <IconPhone className="size-4" />
                  {BRAND_INFO.primaryPhoneDisplay}
                </a>
              </Magnetic>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-abyss/60">
                Replies within a few hours · 9 AM – 9 PM IST
              </p>
              <div className="mt-2 hidden animate-float text-abyss/40 lg:block">
                <IconFish className="size-10" />
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
