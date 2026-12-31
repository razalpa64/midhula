"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { BRAND_INFO } from "@/data/farmData";
import { useSmoothScroll } from "./SmoothScroll";
import { IconBag, IconClose, IconMenu, IconSearch } from "./ui";

const LINKS = [
  { label: "Home", href: "/#top" },
  { label: "Shop", href: "/shop" },
  { label: "Reviews", href: "/#reviews" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/#contact" },
];

export function Navbar({
  selectedCount,
  onOpenEnquiryList,
  onSearch,
  searchQuery,
}: {
  selectedCount: number;
  onOpenEnquiryList: () => void;
  onSearch: (query: string) => void;
  searchQuery: string;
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
    if (href.startsWith("/shop") || href === "/shop") {
      router.push(href);
      return;
    }
    if (href.startsWith("/") && href.includes("#")) {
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
    const el = document.querySelector(href);
    if (!el) return;
    if (lenis) lenis.scrollTo(el as HTMLElement, { offset: -80, duration: 1.1 });
    else (el as HTMLElement).scrollIntoView({ behavior: "smooth" });
  };

  const submitSearch = (e: FormEvent) => {
    e.preventDefault();
    onSearch(q);
    const params = q.trim() ? `?q=${encodeURIComponent(q.trim())}` : "";
    router.push(`/shop${params}`);
  };

  const typeSearch = (value: string) => {
    setQ(value);
    onSearch(value);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-page/95 pt-[env(safe-area-inset-top)] backdrop-blur-md">
      <div className="mx-auto flex max-w-[1180px] items-center gap-2 px-3 py-2.5 md:gap-3 md:px-8 md:py-3">
        <button
          type="button"
          onClick={() => go("#top")}
          className="flex min-h-11 min-w-0 shrink-0 items-center gap-2"
          aria-label="Midhula Farm Hut — home"
        >
          <img src="/images/brand/logo-transparent.png" alt="" className="size-8 rounded-full object-cover md:size-9" />
          <span className="text-left leading-none">
            <span className="block font-display text-[14px] font-extrabold tracking-tight md:text-[15px]">MIDHULA</span>
            <span className="mt-0.5 hidden text-[10px] uppercase tracking-[0.16em] text-muted sm:block">Farm Hut</span>
          </span>
        </button>

        <nav className="hidden flex-1 items-center justify-center gap-6 text-sm text-muted lg:flex" aria-label="Primary">
          {LINKS.map((link) => (
            <button type="button" key={link.href} onClick={() => go(link.href)} className="hover:text-ink">
              {link.label}
            </button>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1">
          <button
            type="button"
            onClick={onOpenEnquiryList}
            className="relative grid size-11 place-items-center rounded-full text-navy"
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
            className="hidden rounded-full bg-navy px-4 py-2.5 text-sm font-semibold text-white sm:inline-flex"
          >
            Enquire now
          </a>

          <button
            type="button"
            className="grid size-11 place-items-center rounded-full border border-line lg:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
          >
            <IconMenu className="size-4" />
          </button>
        </div>
      </div>

      <form onSubmit={submitSearch} className="mx-auto max-w-[1180px] px-3 pb-2.5 md:px-8">
        <label className="relative block">
          <span className="sr-only">Search varieties</span>
          <IconSearch className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <input
            value={q}
            onChange={(e) => typeSearch(e.target.value)}
            placeholder="Search guppies, bettas, moina…"
            className="w-full rounded-full border border-line bg-soft py-2.5 pl-11 pr-4 text-base outline-none placeholder:text-muted/70 focus:border-navy md:py-2.5 md:text-sm"
          />
        </label>
      </form>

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
          <form onSubmit={submitSearch} className="relative mt-6">
            <IconSearch className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
            <input
              value={q}
              onChange={(e) => typeSearch(e.target.value)}
              placeholder="Search varieties…"
              aria-label="Search varieties"
              autoFocus
              className="w-full rounded-full border border-line bg-soft py-3.5 pl-10 pr-4 text-base"
            />
          </form>
          <nav className="mt-8 flex flex-1 flex-col gap-1 overflow-y-auto font-display text-[1.75rem] font-bold leading-none" aria-label="Mobile">
            {LINKS.map((link) => (
              <button type="button" key={link.href} onClick={() => go(link.href)} className="min-h-14 text-left">
                {link.label}
              </button>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              onOpenEnquiryList();
            }}
            className="mt-4 w-full min-h-12 rounded-full border border-line py-3 text-sm font-semibold"
          >
            Open bag ({selectedCount})
          </button>
          <a
            href={BRAND_INFO.defaultWhatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-3 flex min-h-12 items-center justify-center rounded-full bg-navy py-3 font-semibold text-white"
          >
            Enquire now
          </a>
        </div>
      ) : null}
    </header>
  );
}
