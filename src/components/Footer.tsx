"use client";

import { BRAND_INFO } from "@/data/farmData";

export function Footer() {
  return (
    <footer id="contact" className="border-t border-line bg-page">
      <div className="mx-auto grid max-w-[1180px] gap-8 px-4 py-10 md:grid-cols-4 md:gap-10 md:px-8 md:py-14">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <img src="/images/brand/logo-transparent.png" alt="" className="size-9 rounded-full object-cover" />
            <span className="font-display text-lg font-extrabold">MIDHULA</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
            Ornamental fish farm & live feeds · Nooluvally, Chembuchira, Thrissur.
            Oxygen-packed across Kerala and India.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold">Visit</h4>
          <p className="mt-3 text-sm leading-relaxed text-muted">{BRAND_INFO.address}</p>
          <a href={BRAND_INFO.googleMapsUrl} className="mt-2 inline-block text-sm font-semibold text-navy" target="_blank" rel="noreferrer">
            Open maps
          </a>
        </div>
        <div>
          <h4 className="text-sm font-semibold">Contact</h4>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li><a className="hover:text-ink" href={BRAND_INFO.primaryPhoneHref}>{BRAND_INFO.primaryPhoneDisplay}</a></li>
            <li><a className="hover:text-ink" href={BRAND_INFO.emailHref}>{BRAND_INFO.email}</a></li>
            <li><a className="hover:text-ink" href={BRAND_INFO.defaultWhatsappUrl} target="_blank" rel="noreferrer">WhatsApp enquiry</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line py-5 pb-[calc(5.25rem+env(safe-area-inset-bottom))] text-center text-xs text-muted md:pb-5">
        © 2026 Midhula Farm Hut · Thrissur, Kerala
      </div>
    </footer>
  );
}
