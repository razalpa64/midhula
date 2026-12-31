"use client";

import { BRAND_INFO } from "@/data/farmData";

export function Footer() {
  return (
    <footer id="contact" className="bg-navy text-white">
      <div className="bg-navy text-white">
        <div className="mx-auto max-w-[1180px] px-4 py-10 md:px-8 md:py-14">
          <blockquote className="hidden max-w-2xl font-serif text-[1.15rem] italic leading-snug text-white md:block md:text-2xl">
            “{BRAND_INFO.storyQuote}”
          </blockquote>
          <p className="mt-4 hidden text-sm text-white/70 md:block">— The founder, Midhula Farm Hut</p>

          <div className="grid gap-8 md:mt-10 md:grid-cols-4 md:gap-10">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2">
                <img
                  src="/images/brand/logo-transparent.png"
                  alt=""
                  className="size-9 rounded-full object-cover ring-1 ring-white/25"
                />
                <span className="font-display text-lg font-extrabold text-white">MIDHULA</span>
              </div>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
                Ornamental fish farm & live feeds · Nooluvally, Chembuchira, Thrissur.
                Oxygen-packed across Kerala and India.
              </p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Visit</h4>
              <p className="mt-3 text-sm leading-relaxed text-white/70">{BRAND_INFO.address}</p>
              <a
                href={BRAND_INFO.googleMapsUrl}
                className="mt-2 inline-block text-sm font-semibold text-white underline underline-offset-4"
                target="_blank"
                rel="noreferrer"
              >
                Open maps
              </a>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Contact</h4>
              <ul className="mt-3 space-y-2 text-sm text-white/70">
                <li>
                  <a className="hover:text-white" href={BRAND_INFO.primaryPhoneHref}>
                    {BRAND_INFO.primaryPhoneDisplay}
                  </a>
                </li>
                <li>
                  <a className="hover:text-white" href={BRAND_INFO.emailHref}>
                    {BRAND_INFO.email}
                  </a>
                </li>
                <li>
                  <a className="hover:text-white" href={BRAND_INFO.defaultWhatsappUrl} target="_blank" rel="noreferrer">
                    WhatsApp enquiry
                  </a>
                </li>
                <li>
                  <a className="hover:text-white" href={BRAND_INFO.social.youtube.url} target="_blank" rel="noreferrer">
                    YouTube · {BRAND_INFO.social.youtube.videos} guides
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-white/15 px-4 py-5 pb-[calc(5.25rem+env(safe-area-inset-bottom))] text-center text-xs text-white/70 md:pb-5">
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
          <a href="/about" className="hover:text-white">
            About
          </a>
          <a href="/guides" className="hover:text-white">
            Guides
          </a>
          <a href="/contact" className="hover:text-white">
            Contact
          </a>
          <a href="/faq" className="hover:text-white">
            FAQ
          </a>
          <a href="/shipping" className="hover:text-white">
            Dispatch
          </a>
          <a href="/returns" className="hover:text-white">
            Returns
          </a>
          <a href="/privacy" className="hover:text-white">
            Privacy
          </a>
          <a href="/terms" className="hover:text-white">
            Terms
          </a>
          <a href="/shop/wishlist" className="hover:text-white">
            Wishlist
          </a>
        </div>
        <p className="mt-3">© 2026 Midhula Farm Hut · Thrissur, Kerala</p>
      </div>
    </footer>
  );
}
