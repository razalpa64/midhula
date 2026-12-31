"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { BRAND_INFO } from "@/data/farmData";
import { useSmoothScroll } from "./SmoothScroll";
import { IconBag, IconClose, IconMenu, IconSearch } from "./ui";

const LINKS = [
  { label: "Home", href: "/#top" },
  { label: "Shop", href: "/#shop" },
  { label: "About", href: "/about" },
  { label: "Guides", href: "/guides" },
  { label: "Wishlist", href: "/shop/wishlist" },
  { label: "Reviews", href: "/reviews" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export function Navbar({
  selectedCount,
  onOpenEnquiryList,
  onSearch,
  searchQuery = "",
}: {
  selectedCount: number;
  onOpenEnquiryList: () => void;
  onSearch?: (query: string) => void;
  searchQuery?: string;
}) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState(searchQuery);
  const lenis = useSmoothScroll();
  const router = useRouter();

  useEffect(() => {
    setQ(searchQuery);
  }, [searchQuery]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = (href: string) => {
    setOpen(false);
    if (href.includes("#")) {
      const hash = href.slice(href.indexOf("#"));
      const el = document.querySelector(hash);
      if (el) {
        if (lenis) lenis.scrollTo(el as HTMLElement, { offset: -80, duration: 1.1 });
        else (el as HTMLElement).scrollIntoView({ behavior: "smooth" });
        return;
      }
      router.push(href);
      return;
    }
    router.push(href);
  };

  const submitSearch = (e: FormEvent) => {
    e.preventDefault();
    setOpen(false);
    if (onSearch) {
      onSearch(q.trim());
      return;
    }
    const params = q.trim() ? `?q=${encodeURIComponent(q.trim())}` : "";
    window.location.assign(`/${params}#shop`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-page/95 pt-[env(safe-area-inset-top)] backdrop-blur-md">
      <div className="mx-auto flex max-w-[1180px] items-center gap-2 px-3 py-2.5 md:gap-4 md:px-8 md:py-3">
        <button
          type="button"
          onClick={() => go("/#top")}
          className="flex min-h-11 shrink-0 items-center gap-2"
          aria-label="Midhula Farm Hut — home"
        >
          <img src="/images/brand/logo-transparent.png" alt="" className="size-8 rounded-full object-cover" />
          <span className="hidden font-display text-[15px] font-extrabold tracking-tight sm:block">MIDHULA</span>
        </button>

        <nav className="hidden items-center gap-5 text-sm text-muted lg:flex" aria-label="Primary">
          {LINKS.filter((l) => l.label !== "Home").map((link) => (
            <button type="button" key={link.href} onClick={() => go(link.href)} className="hover:text-ink">
              {link.label}
            </button>
          ))}
        </nav>

        <form onSubmit={submitSearch} className="relative min-w-0 flex-1 lg:ml-auto lg:max-w-[260px]">
          <IconSearch className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search fish…"
            aria-label="Search catalogue"
            className="w-full rounded-full border border-line bg-soft py-2.5 pl-10 pr-4 text-sm outline-none placeholder:text-muted/70 focus:border-navy"
          />
        </form>

        <button
          type="button"
          onClick={onOpenEnquiryList}
          className="relative hidden size-11 shrink-0 place-items-center rounded-full text-navy md:grid"
          aria-label={`Open bag, ${selectedCount} items`}
        >
          <IconBag className="size-5" />
          {selectedCount > 0 ? (
            <span className="absolute right-1 top-1 grid min-w-4 place-items-center rounded-full bg-navy px-1 text-[10px] font-bold leading-4 text-white">
              {selectedCount}
            </span>
          ) : null}
        </button>

        <a
          href={BRAND_INFO.defaultWhatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="hidden shrink-0 rounded-full bg-navy px-4 py-2.5 text-sm font-semibold text-white lg:inline-flex"
        >
          WhatsApp
        </a>

        <button
          type="button"
          className="grid size-11 shrink-0 place-items-center rounded-full border border-line lg:hidden"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          aria-expanded={open}
        >
          <IconMenu className="size-4" />
        </button>
      </div>

      {open ? (
        <div className="fixed inset-0 z-[70] flex flex-col bg-page px-6 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-[max(1.25rem,env(safe-area-inset-top))] lg:hidden">
          <div className="flex items-center justify-between">
            <span className="font-display text-lg font-extrabold">MIDHULA</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="grid size-11 place-items-center rounded-full border border-line"
            >
              <IconClose className="size-5" />
            </button>
          </div>
          <nav className="mt-8 flex flex-1 flex-col gap-1 font-display text-[1.75rem] font-bold leading-none" aria-label="Mobile">
            {LINKS.map((link) => (
              <button type="button" key={link.href} onClick={() => go(link.href)} className="min-h-14 text-left">
                {link.label}
              </button>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
