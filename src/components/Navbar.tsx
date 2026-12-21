"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { BRAND_INFO } from "@/data/farmData";
import {
  CloseIcon,
  ListBucketIcon,
  MenuIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "./Icons";

interface NavbarProps {
  selectedCount: number;
  onOpenEnquiryList: () => void;
}

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Fish Collection", href: "#collection" },
  { label: "Our Farm", href: "#our-farm" },
  { label: "Fish Care Guides", href: "#guides" },
  { label: "Contact", href: "#contact" },
];

export function Navbar({ selectedCount, onOpenEnquiryList }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 32);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-300 border-b ${
        scrolled
          ? "bg-cream/95 backdrop-blur-md border-border-sand/80 text-ink shadow-sm"
          : "bg-teal-abyss/95 backdrop-blur-md border-white/10 text-white"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Identity */}
        <a
          href="#home"
          className="flex items-center gap-3 rounded-full py-1 pr-2 transition-opacity hover:opacity-90"
        >
          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-white/20 bg-teal-abyss shadow-sm sm:h-11 sm:w-11">
            <Image
              src="/images/brand/logo-transparent.png"
              alt="Midhula Farm Hut official logo"
              fill
              sizes="44px"
              className="object-contain p-0.5"
              preload
            />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-serif text-base font-semibold tracking-tight sm:text-lg">
              {BRAND_INFO.name}
            </span>
            <span
              className={`text-[11px] font-medium tracking-wide ${
                scrolled ? "text-ink-muted" : "text-cream/75"
              }`}
            >
              Thrissur, Kerala
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                scrolled
                  ? "text-ink/85 hover:bg-cream-alt hover:text-teal-abyss"
                  : "text-cream/90 hover:bg-white/10 hover:text-white"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {selectedCount > 0 && (
            <button
              type="button"
              onClick={onOpenEnquiryList}
              aria-label={`Open enquiry list with ${selectedCount} selected varieties`}
              className={`inline-flex min-h-[42px] items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                scrolled
                  ? "border-teal-deep/25 bg-cream-alt text-teal-abyss hover:bg-border-sand/60"
                  : "border-white/25 bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              <ListBucketIcon className="h-4 w-4 text-coral" />
              <span className="hidden sm:inline">Enquiry List</span>
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-coral px-1.5 text-[11px] font-bold text-white">
                {selectedCount}
              </span>
            </button>
          )}

          <a
            href={BRAND_INFO.defaultWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-[42px] items-center gap-2 rounded-full bg-whatsapp px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-whatsapp-hover sm:inline-flex"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>WhatsApp</span>
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors lg:hidden ${
              scrolled
                ? "border-border-sand bg-cream text-ink hover:bg-cream-alt"
                : "border-white/20 bg-white/10 text-white hover:bg-white/20"
            }`}
          >
            {menuOpen ? (
              <CloseIcon className="h-5 w-5" />
            ) : (
              <MenuIcon className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Accessible Mobile Navigation Panel */}
      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile Navigation"
          className="border-t border-white/10 bg-teal-abyss px-4 pb-6 pt-4 text-white lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[48px] items-center justify-between rounded-xl px-4 py-3 text-base font-medium text-cream/95 transition-colors hover:bg-white/10"
              >
                <span>{item.label}</span>
                <span aria-hidden="true" className="text-coral">
                  →
                </span>
              </a>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-white/10 pt-4 sm:grid-cols-2">
            <a
              href={BRAND_INFO.defaultWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-whatsapp px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-whatsapp-hover"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Order on WhatsApp</span>
            </a>
            <a
              href={BRAND_INFO.primaryPhoneHref}
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/15"
            >
              <PhoneIcon className="h-4 w-4" />
              <span>Call {BRAND_INFO.primaryPhoneDisplay}</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
