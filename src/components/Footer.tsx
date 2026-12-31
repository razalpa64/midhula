"use client";

import { BRAND_INFO } from "@/data/farmData";

export function Footer() {
  return (
    <footer id="contact" className="border-t border-line">
      <div className="mx-auto grid max-w-[1400px] gap-10 px-5 py-14 md:grid-cols-4 md:px-12 md:py-20">
        <div className="md:col-span-2">
          <span className="font-serif text-4xl md:text-5xl">MIDHULA</span>
          <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-muted">
            Ornamental fish farm & live feeds · Nooluvally, Chembuchira, Thrissur.
            Oxygen-packed across Kerala and India.
          </p>
        </div>
        <div>
          <h4 className="text-[11px] font-semibold uppercase tracking-[0.22em]">Visit</h4>
          <p className="mt-3 text-sm leading-relaxed text-muted">{BRAND_INFO.address}</p>
          <a href={BRAND_INFO.googleMapsUrl} className="mt-2 inline-block text-sm font-semibold underline underline-offset-4" target="_blank" rel="noreferrer">
            Open maps
          </a>
        </div>
        <div>
          <h4 className="text-[11px] font-semibold uppercase tracking-[0.22em]">Contact</h4>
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
