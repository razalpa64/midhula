"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { BRAND_INFO } from "@/data/farmData";
import {
  ArrowUpRightIcon,
  CloseIcon,
  ListBucketIcon,
  MenuIcon,
  MoonIcon,
  PhoneIcon,
  SunIcon,
  WhatsAppIcon,
} from "./Icons";

interface NavbarProps {
  selectedCount: number;
  onOpenEnquiryList: () => void;
}

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Collection", href: "#collection" },
  { label: "Our Farm", href: "#our-farm" },
  { label: "Guides", href: "#guides" },
  { label: "Community", href: "#community" },
  { label: "Contact", href: "#contact" },
];

export function Navbar({ selectedCount, onOpenEnquiryList }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const toggleTheme = () => {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("mfh-theme", next ? "dark" : "light");
    } catch {
      // ignore storage errors
    }
  };

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-5 sm:pt-4">
      <div
        className={`mx-auto flex max-w-[1440px] items-center justify-between gap-3 rounded-full border px-3 py-2 transition-all duration-500 ease-shape sm:px-4 ${
          scrolled
            ? "border-[var(--border-subtle)] bg-[var(--surface-card)]/90 shadow-[0_14px_40px_-18px_rgba(0,0,0,0.22)] backdrop-blur-xl"
            : "border-[var(--border-subtle)] bg-[var(--surface-bg)]/75 backdrop-blur-md"
        }`}
      >
        {/* Brand Identity */}
        <a
          href="#home"
          className="group flex items-center gap-2.5 rounded-full pr-2"
        >
          <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border border-black/10 bg-[#0b0d0c] transition-transform duration-500 ease-shape group-hover:rotate-12 sm:h-10 sm:w-10">
            <Image
              src="/images/brand/logo-transparent.png"
              alt="Midhula Farm Hut official logo"
              fill
              sizes="40px"
              className="object-contain p-0.5"
              priority
            />
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-sm font-bold tracking-[-0.02em] text-[var(--text-main)] sm:text-[15px]">
              {BRAND_INFO.name}
            </span>
            <span className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
              Thrissur · Kerala
            </span>
          </div>
        </a>

        {/* Desktop Centered Pill Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-0.5 rounded-full bg-[var(--surface-muted)]/75 p-1 lg:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3.5 py-2 text-[13px] font-medium text-[var(--text-main)]/80 transition-all duration-300 ease-shape hover:bg-[var(--surface-card)] hover:text-[var(--text-main)] hover:shadow-xs"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          {/* MadeByShape Signature Light/Dark Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle light and dark theme"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--surface-card)] text-[var(--text-main)] transition-all duration-300 ease-shape hover:border-[#d0ff71] hover:bg-[#d0ff71] hover:text-[#0b0d0c]"
          >
            <SunIcon className="hidden h-4 w-4 dark:block" />
            <MoonIcon className="block h-4 w-4 dark:hidden" />
          </button>

          {selectedCount > 0 && (
            <button
              type="button"
              onClick={onOpenEnquiryList}
              aria-label={`Open enquiry list with ${selectedCount} selected varieties`}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-card)] px-3.5 text-xs font-semibold text-[var(--text-main)] transition-colors hover:border-[#d0ff71]"
            >
              <ListBucketIcon className="h-4 w-4" />
              <span className="hidden sm:inline">List</span>
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#d0ff71] px-1.5 font-mono text-[11px] font-bold text-[#0b0d0c]">
                {selectedCount}
              </span>
            </button>
          )}

          {/* Primary WhatsApp Rolling Pill CTA */}
          <a
            href={BRAND_INFO.defaultWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="CHAT ↗"
            className="group/navcta hidden h-10 items-center gap-2.5 rounded-full bg-[#0b0d0c] pl-4 pr-1 text-[13px] font-semibold text-[#f4f5f2] transition-colors duration-300 ease-shape hover:bg-[#d0ff71] hover:text-[#0b0d0c] dark:bg-[#d0ff71] dark:text-[#0b0d0c] dark:hover:bg-[#befa45] sm:inline-flex"
          >
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#d0ff71] transition-colors group-hover/navcta:bg-[#0b0d0c] dark:bg-[#0b0d0c]" />
              <span>WhatsApp</span>
            </span>
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#d0ff71] text-[#0b0d0c] transition-transform duration-500 ease-shape group-hover/navcta:rotate-45 group-hover/navcta:bg-[#0b0d0c] group-hover/navcta:text-[#d0ff71] dark:bg-[#0b0d0c] dark:text-[#d0ff71]">
              <ArrowUpRightIcon className="h-3.5 w-3.5" />
            </span>
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--surface-card)] text-[var(--text-main)] transition-colors hover:bg-[#d0ff71] hover:text-[#0b0d0c] lg:hidden"
          >
            {menuOpen ? (
              <CloseIcon className="h-4 w-4" />
            ) : (
              <MenuIcon className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Full-style Floating Mobile Menu Card */}
      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile Navigation"
          className="animate-card-in mx-auto mt-2.5 max-w-[1440px] rounded-[28px] border border-white/10 bg-[#0b0d0c] p-5 text-[#f4f5f2] shadow-2xl lg:hidden"
        >
          <div className="flex flex-col divide-y divide-white/10">
            {NAV_LINKS.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[54px] items-center justify-between py-2.5 text-2xl font-medium tracking-tight text-white/95 transition-colors hover:text-[#d0ff71]"
              >
                <span className="flex items-center gap-3">
                  <span className="font-mono text-xs text-[#d0ff71]">
                    0{idx + 1}
                  </span>
                  <span>{item.label}</span>
                </span>
                <ArrowUpRightIcon className="h-5 w-5 text-[#d0ff71]" />
              </a>
            ))}
          </div>

          <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <a
              href={BRAND_INFO.defaultWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#d0ff71] px-5 py-3 text-sm font-semibold text-[#0b0d0c]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Order on WhatsApp</span>
            </a>
            <a
              href={BRAND_INFO.primaryPhoneHref}
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white"
            >
              <PhoneIcon className="h-4 w-4" />
              <span>{BRAND_INFO.primaryPhoneDisplay}</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
