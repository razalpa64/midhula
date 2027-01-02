"use client";

import Link from "next/link";
import { BRAND_INFO } from "@/data/farmData";
import { CATALOGUE_CATEGORIES } from "@/lib/catalogue";

export function Footer() {
  return (
    <footer id="contact" className="bg-abyss text-white">
      <div className="bg-abyss text-white">
        <div className="mx-auto max-w-[1180px] px-4 py-10 md:px-8 md:py-14">
          <div className="grid gap-8 md:grid-cols-4 md:gap-10">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2">
                <img loading="lazy" decoding="async"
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
              <h2 className="text-sm font-semibold text-white">Visit</h2>
              <p className="mt-3 text-sm leading-relaxed text-white/70">{BRAND_INFO.address}</p>
              <a
                href={BRAND_INFO.googleMapsUrl}
                className="mt-2 inline-block text-sm font-semibold text-white underline underline-offset-4"
                target="_blank"
                rel="noreferrer"
              >
                Open maps
              </a>
              <a
                href={BRAND_INFO.googleBusinessUrl}
                className="mt-2 block text-sm font-semibold text-white underline underline-offset-4"
                target="_blank"
                rel="noreferrer"
              >
                Google Business Profile
              </a>
            </div>
            <div>
              <h2 className="text-sm font-semibold text-white">Contact</h2>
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
        <nav aria-label="Browse varieties" className="mx-auto mb-5 max-w-[1180px] border-b border-white/15 pb-5 text-left">
          <h2 className="text-sm font-semibold text-white">Browse varieties</h2>
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-white/70">
            {CATALOGUE_CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link href={`/shop/${c.slug}`} className="hover:text-white">
                  {c.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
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
