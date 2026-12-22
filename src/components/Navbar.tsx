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
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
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
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ease-shape ${
        scrolled
          ? "border-b border-[var(--border-subtle)] bg-[var(--page-bg)]/92 px-0 pt-0 shadow-[0_10px_30px_-20px_rgba(0,0,0,0.28)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent px-3 pt-3 sm:px-6 sm:pt-4 lg:px-8"
      }`}
    >
      <div
        className={`mx-auto flex max-w-[1380px] items-center justify-between gap-2.5 transition-all duration-300 ease-shape sm:gap-4 ${
          scrolled
            ? "rounded-none border border-transparent bg-transparent px-4 py-2 sm:px-6 lg:px-8"
            : "rounded-full border border-transparent bg-[var(--page-bg)]/65 px-2.5 py-1.5 backdrop-blur-md sm:px-4 sm:py-2"
        }`}
      >
        {/* Brand Identity */}
        <a
          href="#home"
          className="group flex min-w-0 items-center gap-2.5 rounded-full pr-1"
        >
          <div className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full border border-black/10 bg-[#0b0d0c] transition-transform duration-500 ease-shape group-hover:rotate-12 sm:h-9 sm:w-9">
            <Image
              src="/images/brand/logo-transparent.png"
              alt="Midhula Farm Hut official logo"
              fill
              sizes="36px"
              className="object-contain p-0.5"
              priority
            />
          </div>
          <span className="truncate text-[14px] font-semibold tracking-[-0.025em] text-[var(--text-main)] sm:text-[15px]">
            {BRAND_INFO.name}
          </span>
        </a>

        {/* Calm Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-[var(--text-muted)] transition-colors duration-250 ease-shape hover:bg-[var(--surface-muted)] hover:text-[var(--text-main)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Streamlined Right Actions */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle light and dark theme"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--surface-card)] text-[var(--text-main)] transition-colors duration-250 hover:border-[#d0ff71] hover:bg-[#d0ff71] hover:text-[#0b0d0c]"
          >
            <SunIcon className="hidden h-4 w-4 dark:block" />
            <MoonIcon className="block h-4 w-4 dark:hidden" />
          </button>

          {selectedCount > 0 && (
            <button
              type="button"
              onClick={onOpenEnquiryList}
              aria-label={`Open enquiry list with ${selectedCount} selected items`}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-card)] px-2.5 text-xs font-semibold text-[var(--text-main)] transition-colors hover:border-[#d0ff71] sm:gap-2 sm:px-3.5"
            >
              <ListBucketIcon className="h-4 w-4" />
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#d0ff71] px-1.5 font-mono text-xs font-bold text-[#0b0d0c]">
                {selectedCount}
              </span>
            </button>
          )}

          <a
            href={BRAND_INFO.defaultWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="CHAT"
            className="group/navcta hidden min-h-[44px] items-center gap-2.5 rounded-full bg-[#0b0d0c] pl-5 pr-1 text-[13px] font-semibold text-[#f4f5f2] transition-colors duration-300 ease-shape hover:bg-[#d0ff71] hover:text-[#0b0d0c] dark:bg-[#d0ff71] dark:text-[#0b0d0c] dark:hover:bg-[#befa45] sm:inline-flex"
          >
            <span>WhatsApp</span>
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#d0ff71] text-[#0b0d0c] transition-transform duration-400 ease-shape group-hover/navcta:rotate-45 group-hover/navcta:bg-[#0b0d0c] group-hover/navcta:text-[#d0ff71] dark:bg-[#0b0d0c] dark:text-[#d0ff71]">
              <ArrowUpRightIcon className="h-3.5 w-3.5" />
            </span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--surface-card)] text-[var(--text-main)] transition-colors hover:bg-[#d0ff71] hover:text-[#0b0d0c] lg:hidden"
          >
            {menuOpen ? (
              <CloseIcon className="h-4 w-4" />
            ) : (
              <MenuIcon className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Overlay Card with Backdrop Scrim */}
      {menuOpen && (
        <>
          <button
            type="button"
            aria-label="Close mobile menu"
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 -z-10 bg-black/50 backdrop-blur-xs lg:hidden"
          />
          <div className="px-3 pb-3 sm:px-6 lg:hidden">
            <nav
              id="mobile-navigation"
              aria-label="Mobile Navigation"
              className="animate-card-in mx-auto mt-2.5 max-w-[1380px] rounded-[24px] border border-white/10 bg-[#0b0d0c] p-5 text-[#f4f5f2] shadow-2xl"
            >
              <div className="flex flex-col divide-y divide-white/10">
                {NAV_LINKS.map((item, idx) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex min-h-[52px] items-center justify-between py-2 text-xl font-medium tracking-tight text-white/95 transition-colors hover:text-[#d0ff71]"
                  >
                    <span className="flex items-center gap-3.5">
                      <span className="font-mono text-xs text-[#d0ff71]">
                        0{idx + 1}
                      </span>
                      <span>{item.label}</span>
                    </span>
                    <ArrowUpRightIcon className="h-5 w-5 text-[#d0ff71]" />
                  </a>
                ))}
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2.5">
                <a
                  href={BRAND_INFO.defaultWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#d0ff71] px-4 py-3 text-sm font-semibold text-[#0b0d0c]"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={BRAND_INFO.primaryPhoneHref}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-3 text-sm font-semibold text-white"
                >
                  <PhoneIcon className="h-4 w-4 shrink-0" />
                  <span>Call Farm</span>
                </a>
              </div>
            </nav>
          </div>
        </>
      )}
    </header>
  );
}
