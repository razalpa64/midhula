"use client";

import { useEffect, useState, type FormEvent } from "react";
import { BRAND_INFO } from "@/data/farmData";
import { useSmoothScroll } from "./SmoothScroll";
import { IconBag, IconClose, IconMenu, IconSearch } from "./ui";

const LINKS = [
  { label: "Home", href: "#top" },
  { label: "Shop", href: "#collection" },
  { label: "Why", href: "#why" },
  { label: "Guides", href: "#guides" },
  { label: "Contact", href: "#contact" },
];

export function Navbar({
  selectedCount,
  onOpenEnquiryList,
  onSearch,
}: {
  selectedCount: number;
  onOpenEnquiryList: () => void;
  onSearch: (query: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const lenis = useSmoothScroll();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (!el) return;
    if (lenis) lenis.scrollTo(el as HTMLElement, { offset: -80, duration: 1.1 });
    else (el as HTMLElement).scrollIntoView({ behavior: "smooth" });
  };

  const submitSearch = (e: FormEvent) => {
    e.preventDefault();
    onSearch(q);
    go("#collection");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-page/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1180px] items-center gap-3 px-4 py-3 md:px-8">
        <button
          type="button"
          onClick={() => go("#top")}
          className="flex shrink-0 items-center gap-2"
          aria-label="Midhula Farm Hut — home"
        >
          <img src="/images/brand/logo-transparent.png" alt="" className="size-9 rounded-full object-cover" />
          <span className="text-left leading-none">
            <span className="block font-display text-[15px] font-extrabold tracking-tight">MIDHULA</span>
            <span className="mt-0.5 block text-[10px] uppercase tracking-[0.16em] text-muted">Farm Hut</span>
          </span>
        </button>

        <nav className="hidden flex-1 items-center justify-center gap-6 text-sm text-muted lg:flex" aria-label="Primary">
          {LINKS.map((link) => (
            <button type="button" key={link.href} onClick={() => go(link.href)} className="hover:text-ink">
              {link.label}
            </button>
          ))}
        </nav>

        <form onSubmit={submitSearch} className="relative hidden min-w-[180px] flex-1 md:block lg:max-w-xs">
          <IconSearch className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search guppies, bettas, moina…"
            aria-label="Search varieties"
            className="w-full rounded-full border border-line bg-soft py-2.5 pl-10 pr-4 text-sm outline-none placeholder:text-muted/70 focus:border-navy"
          />
        </form>

        <button
          type="button"
          onClick={onOpenEnquiryList}
          className="relative grid size-10 place-items-center rounded-full text-navy"
          aria-label={`Open bag, ${selectedCount} items`}
        >
          <IconBag className="size-5" />
          {selectedCount > 0 ? (
            <span className="absolute right-0.5 top-0.5 grid min-w-4 place-items-center rounded-full bg-navy px-1 text-[10px] font-bold leading-4 text-white">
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
          className="grid size-10 place-items-center rounded-full border border-line lg:hidden"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          aria-expanded={open}
        >
          <IconMenu className="size-4" />
        </button>
      </div>

      {open ? (
        <div className="fixed inset-0 z-[70] bg-page px-6 py-5 lg:hidden">
          <div className="flex items-center justify-between">
            <span className="font-display text-lg font-extrabold">MIDHULA</span>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="grid size-10 place-items-center">
              <IconClose className="size-5" />
            </button>
          </div>
          <form onSubmit={submitSearch} className="relative mt-6">
            <IconSearch className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search varieties…"
              aria-label="Search varieties"
              className="w-full rounded-full border border-line bg-soft py-3 pl-10 pr-4 text-sm"
            />
          </form>
          <nav className="mt-8 flex flex-col gap-4 font-display text-2xl font-bold" aria-label="Mobile">
            {LINKS.map((link) => (
              <button type="button" key={link.href} onClick={() => go(link.href)} className="text-left">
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
            className="mt-8 w-full rounded-full border border-line py-3 text-sm font-semibold"
          >
            Open bag ({selectedCount})
          </button>
          <a
            href={BRAND_INFO.defaultWhatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-3 flex justify-center rounded-full bg-navy py-3 font-semibold text-white"
          >
            Enquire now
          </a>
        </div>
      ) : null}
    </header>
  );
}
