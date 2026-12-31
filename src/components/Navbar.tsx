"use client";

import { useState, type FormEvent } from "react";
import { BRAND_INFO } from "@/data/farmData";
import { useSmoothScroll } from "./SmoothScroll";
import { IconBag, IconClose, IconMenu, IconSearch } from "./ui";

const LINKS = [
  { label: "Home", href: "#top" },
  { label: "Shop", href: "#collection" },
  { label: "Farm", href: "#why" },
  { label: "Guides", href: "#guides" },
  { label: "About", href: "#story" },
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
    <header className="sticky top-0 z-50 bg-page/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1180px] items-center gap-4 px-5 py-4 md:px-8">
        <button onClick={() => go("#top")} className="flex shrink-0 items-center gap-2" aria-label="Midhula Farm Hut">
          <img src="/images/brand/logo-transparent.png" alt="" className="size-9 rounded-full object-cover" />
          <span className="font-display text-lg font-extrabold tracking-tight">MIDHULA</span>
        </button>

        <nav className="hidden flex-1 items-center justify-center gap-7 text-sm text-muted lg:flex" aria-label="Primary">
          {LINKS.map((link) => (
            <button key={link.href} onClick={() => go(link.href)} className="hover:text-ink">
              {link.label}
            </button>
          ))}
        </nav>

        <form onSubmit={submitSearch} className="relative hidden min-w-[220px] flex-1 md:block lg:max-w-xs">
          <IconSearch className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search a variety, feed, or destination…"
            className="w-full rounded-full border border-line bg-soft py-2.5 pl-10 pr-4 text-sm outline-none placeholder:text-muted/70 focus:border-navy"
          />
        </form>

        <button
          onClick={onOpenEnquiryList}
          className="relative hidden items-center gap-2 text-sm text-muted md:flex"
          aria-label="Open bag"
        >
          <IconBag className="size-5" />
          {selectedCount > 0 ? (
            <span className="absolute -right-2 -top-1 grid size-4 place-items-center rounded-full bg-navy text-[10px] text-white">
              {selectedCount}
            </span>
          ) : null}
        </button>

        <a
          href={BRAND_INFO.defaultWhatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="hidden rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white md:inline-flex"
        >
          Enquire now
        </a>

        <button
          className="ml-auto grid size-10 place-items-center rounded-full border border-line lg:hidden"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
        >
          <IconMenu className="size-4" />
        </button>
      </div>

      {open ? (
        <div className="fixed inset-0 z-[70] bg-page px-6 py-5 lg:hidden">
          <div className="flex items-center justify-between">
            <span className="font-display text-lg font-extrabold">MIDHULA</span>
            <button onClick={() => setOpen(false)} aria-label="Close menu" className="grid size-10 place-items-center">
              <IconClose className="size-5" />
            </button>
          </div>
          <nav className="mt-10 flex flex-col gap-4 text-2xl font-display font-bold">
            {LINKS.map((link) => (
              <button key={link.href} onClick={() => go(link.href)} className="text-left">
                {link.label}
              </button>
            ))}
          </nav>
          <a
            href={BRAND_INFO.defaultWhatsappUrl}
            className="mt-10 flex justify-center rounded-full bg-navy py-3 font-semibold text-white"
          >
            Enquire now
          </a>
        </div>
      ) : null}
    </header>
  );
}
