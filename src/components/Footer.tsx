"use client";

import { BRAND_INFO } from "@/data/farmData";
import { useSmoothScroll } from "./SmoothScroll";
import { IconArrowUpRight, IconMail, IconMapPin, IconPhone, IconWhatsApp } from "./ui";

const NAV = [
  { label: "Why Midhula", href: "#why" },
  { label: "Collection", href: "#collection" },
  { label: "Inside the farm", href: "#farm" },
  { label: "How it works", href: "#process" },
  { label: "Guides", href: "#guides" },
  { label: "Our story", href: "#story" },
];

const SOCIALS = [
  { label: "YouTube", handle: "@Midhula_Farm_Hut", url: BRAND_INFO.social.youtube.url },
  { label: "Instagram", handle: "@midhula_farm_hut", url: BRAND_INFO.social.instagram.url },
  { label: "Facebook", handle: "Midhula Farm Hut", url: BRAND_INFO.social.facebook.url },
];

export function Footer() {
  const lenis = useSmoothScroll();
  const go = (href: string) => {
    const el = document.querySelector(href);
    if (!el) return;
    if (lenis) lenis.scrollTo(el as HTMLElement, { offset: -64, duration: 1.3 });
    else (el as HTMLElement).scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer id="contact" className="relative overflow-hidden border-t border-line px-5 pb-10 pt-20 md:px-10">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="relative size-12 overflow-hidden rounded-full border border-line bg-moss">
                <img
                  src="/images/brand/logo-transparent.png"
                  alt=""
                  className="h-full w-full object-cover"
                />
              </span>
              <span className="leading-none">
                <span className="block font-display text-lg font-extrabold uppercase tracking-[0.04em]">
                  Midhula Farm Hut
                </span>
                <span className="mt-1.5 block font-mono text-[9px] uppercase tracking-[0.3em] text-fog">
                  {BRAND_INFO.tagline}
                </span>
              </span>
            </div>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-fog">
              Farm-bred ornamental fish, freshwater shrimp and live feeds from
              Nooluvally, Chembuchira — shipped across Kerala and all of India
              with oxygen, insulation and honest advice.
            </p>
            <a
              href={BRAND_INFO.defaultWhatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-flex items-center gap-2.5 rounded-full bg-lime px-6 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-abyss transition-transform duration-300 hover:scale-105"
            >
              <IconWhatsApp className="size-4" /> Start a WhatsApp enquiry
            </a>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-mono text-[10px] uppercase tracking-[0.26em] text-fog">Explore</h4>
            <ul className="mt-5 space-y-3">
              {NAV.map((item) => (
                <li key={item.href}>
                  <button
                    onClick={() => go(item.href)}
                    className="text-sm text-cream/80 transition-colors hover:text-lime"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-mono text-[10px] uppercase tracking-[0.26em] text-fog">Community</h4>
            <ul className="mt-5 space-y-4">
              {SOCIALS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between gap-2 text-sm text-cream/80 transition-colors hover:text-lime"
                  >
                    <span>
                      <span className="block">{social.label}</span>
                      <span className="mt-0.5 block font-mono text-[10px] text-fog">
                        {social.handle}
                      </span>
                    </span>
                    <IconArrowUpRight className="size-3.5 text-fog transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lime" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-mono text-[10px] uppercase tracking-[0.26em] text-fog">Contact</h4>
            <ul className="mt-5 space-y-4 text-sm text-cream/80">
              <li className="flex items-start gap-3">
                <IconMapPin className="mt-0.5 size-4 shrink-0 text-lime" />
                <a href={BRAND_INFO.googleMapsUrl} target="_blank" rel="noreferrer" className="transition-colors hover:text-lime">
                  {BRAND_INFO.address}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <IconPhone className="size-4 shrink-0 text-lime" />
                <div className="flex flex-col">
                  <a href={BRAND_INFO.primaryPhoneHref} className="transition-colors hover:text-lime">
                    {BRAND_INFO.primaryPhoneDisplay}
                  </a>
                  <a href={BRAND_INFO.secondaryPhoneHref} className="text-fog transition-colors hover:text-lime">
                    {BRAND_INFO.secondaryPhoneDisplay}
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <IconMail className="size-4 shrink-0 text-lime" />
                <a href={BRAND_INFO.emailHref} className="break-all transition-colors hover:text-lime">
                  {BRAND_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-20 select-none overflow-hidden" aria-hidden="true">
          <div className="whitespace-nowrap font-display text-[13.5vw] font-black uppercase leading-[0.85] tracking-[-0.03em] text-outline opacity-25">
            Midhula
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-line pt-6 font-mono text-[10px] uppercase tracking-[0.18em] text-fog md:flex-row md:items-center">
          <span>© 2026 Midhula Farm Hut · Nooluvally, Chembuchira, Thrissur</span>
          <span>Bred with patience · Shipped with care</span>
        </div>
      </div>
    </footer>
  );
}
