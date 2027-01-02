"use client";

import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { BRAND_INFO } from "@/data/farmData";
import { CATALOGUE_PRODUCTS } from "@/lib/catalogue";
import { useDialog } from "@/lib/useDialog";
import { useSmoothScroll } from "./SmoothScroll";
import { IconBag, IconClose, IconMenu, IconSearch } from "./ui";
import { ThemeIconButton, ThemeSegmented } from "./ThemeToggle";

const DESKTOP_LINKS = [
  { label: "Shop", href: "/#shop" },
  { label: "About", href: "/about" },
  { label: "Guides", href: "/guides" },
  { label: "Wishlist", href: "/shop/wishlist" },
  { label: "Reviews", href: "/reviews" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

// Grouped menu: what a customer is usually looking for, with a short note under each item.
const MENU_SECTIONS = [
  {
    heading: "Shop",
    links: [
      { label: "All varieties", href: "/#shop", note: `${CATALOGUE_PRODUCTS.length} listed products` },
      { label: "Wishlist", href: "/shop/wishlist", note: "Saved on this device" },
    ],
  },
  {
    heading: "Learn",
    links: [
      { label: "Free fish guides", href: "/guides", note: `Malayalam videos on YouTube` },
      { label: "About the farm", href: "/about", note: "Our story, from Nooluvally" },
      { label: "FAQ", href: "/faq", note: "Ordering, dispatch and care" },
    ],
  },
  {
    heading: "Help",
    links: [
      { label: "Dispatch", href: "/shipping", note: "How live orders travel" },
      { label: "Returns", href: "/returns", note: "Dead-on-arrival terms" },
      { label: "Reviews", href: "/reviews", note: "What customers say" },
      { label: "Contact", href: "/contact", note: BRAND_INFO.primaryPhoneDisplay },
    ],
  },
];

export function Navbar({
  selectedCount,
  onOpenEnquiryList,
  onSearch,
  onLiveSearch,
  searchQuery = "",
}: {
  selectedCount: number;
  onOpenEnquiryList: () => void;
  onSearch?: (query: string) => void;
  // Called as the user types (debounced). Does not scroll; only filters the shop on the home page.
  onLiveSearch?: (query: string) => void;
  searchQuery?: string;
}) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState(searchQuery);
  const lenis = useSmoothScroll();
  const router = useRouter();
  const closeRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  useDialog(open, menuRef, () => setOpen(false));
  // The menu is portalled to <body> so no parent (header, page shell) can clip or tint it.

  useEffect(() => {
    setQ(searchQuery);
  }, [searchQuery]);

  // Filter as you type. Refs keep new callback identities from re-firing the search.
  // Only fires when the text differs from the committed query, so values pushed in from
  // outside (e.g. a category chip clearing the search) never bounce back as a new search.
  // Passes the untrimmed text so a typed space is not removed by the sync above.
  const liveRef = useRef(onLiveSearch);
  liveRef.current = onLiveSearch;
  const committedRef = useRef(searchQuery);
  committedRef.current = searchQuery;
  useEffect(() => {
    if (q === committedRef.current) return;
    const t = window.setTimeout(() => liveRef.current?.(q), 180);
    return () => window.clearTimeout(t);
  }, [q]);

  // Internal links route client-side; "#section" links on the home page scroll smoothly.
  // External links and modified clicks (new tab) are left to the browser.
  const navigate = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    setOpen(false);
    if (!href.startsWith("/")) return;
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    const hashAt = href.indexOf("#");
    if (hashAt !== -1 && window.location.pathname === "/") {
      const el = document.querySelector(href.slice(hashAt)) as HTMLElement | null;
      if (el) {
        // Wait for the menu's scroll lock to release first, or the restore would cancel this scroll.
        window.setTimeout(() => {
          if (lenis) lenis.scrollTo(el, { offset: -80, duration: 1.1 });
          else el.scrollIntoView({ behavior: "smooth" });
        }, 60);
        return;
      }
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
    <>
      <header className="sticky top-0 z-50 border-b border-line/70 bg-page/95 pt-[env(safe-area-inset-top)] backdrop-blur-md">
        <div className="mx-auto flex max-w-[1180px] items-center gap-2 px-3 py-2.5 md:gap-4 md:px-8 md:py-3">
          <a
            href="/#top"
            onClick={(e) => navigate(e, "/#top")}
            className="flex min-h-11 shrink-0 items-center gap-2"
            aria-label="Midhula Farm Hut — home"
          >
            <img src="/images/brand/logo-transparent.png" alt="" className="size-8 rounded-full object-cover" />
            <span className="hidden font-display text-[15px] font-extrabold tracking-tight sm:block">MIDHULA</span>
          </a>

          <nav className="hidden items-center gap-5 text-sm text-muted lg:flex" aria-label="Primary">
            {DESKTOP_LINKS.map((link) => (
              <a key={link.href} href={link.href} onClick={(e) => navigate(e, link.href)} className="hover:text-ink">
                {link.label}
              </a>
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
            className="hidden h-11 shrink-0 items-center gap-2 rounded-full border border-navy bg-surface pl-3.5 pr-2.5 text-sm font-semibold text-navy transition-colors hover:bg-navy hover:text-on-navy md:inline-flex"
            aria-label={`Open bag, ${selectedCount} ${selectedCount === 1 ? "item" : "items"}`}
          >
            <IconBag className="size-[18px]" />
            <span>Bag</span>
            {selectedCount > 0 ? (
              <span className="grid min-w-6 place-items-center rounded-full bg-navy px-1.5 py-0.5 text-[11px] font-bold leading-none text-on-navy">
                {selectedCount}
              </span>
            ) : null}
          </button>

          <div className="hidden shrink-0 md:block">
            <ThemeIconButton />
          </div>

          <a
            href={BRAND_INFO.defaultWhatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden shrink-0 rounded-full bg-navy px-4 py-2.5 text-sm font-semibold text-on-navy lg:inline-flex"
          >
            WhatsApp
          </a>

          <button
            type="button"
            className="grid size-11 shrink-0 place-items-center rounded-full border border-line lg:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            aria-haspopup="dialog"
          >
            <IconMenu className="size-4" />
          </button>
        </div>
      </header>

      {open
        ? createPortal(
        <div
          ref={menuRef}
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-surface px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-[max(0.9rem,env(safe-area-inset-top))] lg:hidden"
        >
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <img src="/images/brand/logo-transparent.png" alt="" className="size-8 rounded-full object-cover" />
              <span className="font-display text-lg font-extrabold tracking-tight">MIDHULA</span>
            </span>
            <button
              ref={closeRef}
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="grid size-11 place-items-center rounded-full border border-line"
            >
              <IconClose className="size-5" />
            </button>
          </div>

          <ThemeSegmented className="mt-5" />

          <nav className="mt-6 flex-1" aria-label="Mobile">
            {MENU_SECTIONS.map((section) => (
              <div key={section.heading} className="mt-6 first:mt-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">{section.heading}</p>
                <ul className="mt-2 divide-y divide-line border-y border-line">
                  {section.links.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={(e) => navigate(e, link.href)}
                        className="flex min-h-14 items-center justify-between gap-3 py-2.5"
                      >
                        <span className="min-w-0">
                          <span className="block font-display text-[1.05rem] font-bold leading-tight">{link.label}</span>
                          <span className="mt-0.5 block truncate text-xs text-muted">{link.note}</span>
                        </span>
                        <span aria-hidden="true" className="shrink-0 text-muted">
                          →
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <div className="mt-6">
            <a
              href={BRAND_INFO.defaultWhatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="flex min-h-12 items-center justify-center rounded-full bg-navy px-5 text-sm font-semibold text-on-navy"
            >
              Enquire on WhatsApp
            </a>
            <p className="mt-2 text-center text-[11px] text-muted">Opening WhatsApp is not a confirmed order.</p>
          </div>
        </div>,
        document.body
          )
        : null}
    </>
  );
}
