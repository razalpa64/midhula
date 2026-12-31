"use client";

import { useEffect, useMemo, useState } from "react";
import { BRAND_INFO, buildBagEnquiryMessage, buildWhatsAppUrl } from "@/data/farmData";
import {
  CATALOGUE_PRODUCTS,
  formatPrice,
  type CatalogueProduct,
} from "@/lib/catalogue";
import { SmoothScrollProvider, useSmoothScroll } from "./SmoothScroll";
import { Collection } from "./Collection";
import { CtaBand } from "./CtaBand";
import { EnquiryDrawer } from "./EnquiryDrawer";
import { Faq } from "./Faq";
import { Footer } from "./Footer";
import { Guides } from "./Guides";
import { Hero } from "./Hero";
import { Marquee, PhotoStrip } from "./Marquee";
import { Navbar } from "./Navbar";
import { Process } from "./Process";
import { Reviews } from "./Reviews";
import { QuickView } from "./QuickView";
import { Story } from "./Story";
import { WhyMidhula } from "./WhyMidhula";
import { IconBag, IconWhatsApp } from "./ui";

const STORAGE_KEY = "mfh-enquiry-quantities";

function scrollToId(id: string, lenis: ReturnType<typeof useSmoothScroll>) {
  const el = document.querySelector(id);
  if (!el) return;
  if (lenis) lenis.scrollTo(el as HTMLElement, { offset: -80, duration: 1.1 });
  else (el as HTMLElement).scrollIntoView({ behavior: "smooth" });
}

function SiteInner() {
  const lenis = useSmoothScroll();
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [hydrated, setHydrated] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toastDismissed, setToastDismissed] = useState(false);
  const [activeCategory, setActiveCategory] = useState("");
  const [quickView, setQuickView] = useState<CatalogueProduct | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    let saved: Record<string, number> = {};
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Record<string, unknown>;
        const ids = new Set(CATALOGUE_PRODUCTS.map((p) => p.id));
        Object.entries(parsed).forEach(([id, val]) => {
          if (!ids.has(id)) return;
          if (typeof val === "number" && Number.isFinite(val) && val > 0) {
            saved[id] = Math.min(99, Math.floor(val));
          }
        });
      }
    } catch {
      saved = {};
    }
    const raf = window.requestAnimationFrame(() => {
      if (Object.keys(saved).length > 0) setQuantities(saved);
      setHydrated(true);
    });
    return () => window.cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(quantities));
    } catch {
      /* ignore */
    }
  }, [quantities, hydrated]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const qq = params.get("q");
    const cc = params.get("cat");
    if (qq) setSearchQuery(qq);
    if (cc) setActiveCategory(cc);
    const goShopHash =
      window.location.hash === "#shop" || window.location.hash === "#collection" || qq || cc;
    if (goShopHash) {
      window.setTimeout(() => scrollToId("#shop", lenis), 80);
    }
  }, [lenis]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (quickView) setQuickView(null);
      else if (drawerOpen) setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [quickView, drawerOpen]);

  const selectedItems = CATALOGUE_PRODUCTS.filter((item) => (quantities[item.id] ?? 0) > 0).map(
    (product) => ({
      fish: {
        id: product.id,
        name: product.name,
        imageSrc: product.images[0] ?? "",
        imageAlt: product.name,
        availabilityLabel: formatPrice(product),
      },
      qty: quantities[product.id],
    })
  );
  const totalCount = selectedItems.reduce((sum, entry) => sum + entry.qty, 0);

  const checkoutHref = useMemo(
    () =>
      buildWhatsAppUrl(
        buildBagEnquiryMessage(
          selectedItems.map(({ fish, qty }) => ({
            name: `${fish.name} — ${fish.availabilityLabel}`,
            qty,
          }))
        )
      ),
    [selectedItems]
  );

  const handleAddToBag = (product: CatalogueProduct, extra = 1) => {
    setToastDismissed(false);
    setQuantities((prev) => ({
      ...prev,
      [product.id]: Math.min(99, (prev[product.id] ?? 0) + extra),
    }));
  };

  const handleAddOrUpdate = (product: CatalogueProduct, qty: number) => {
    setToastDismissed(false);
    setQuantities((prev) => ({
      ...prev,
      [product.id]: Math.max(1, Math.min(99, qty)),
    }));
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setQuantities((prev) => {
      const nextQty = (prev[id] ?? 0) + delta;
      if (nextQty <= 0) {
        const next = { ...prev };
        delete next[id];
        return next;
      }
      return { ...prev, [id]: Math.min(99, nextQty) };
    });
  };

  const goShop = (categorySlug = "") => {
    setSearchQuery("");
    setActiveCategory(categorySlug);
    window.setTimeout(() => scrollToId("#shop", lenis), 40);
  };

  const onSearch = (query: string) => {
    setSearchQuery(query);
    setActiveCategory("");
    window.setTimeout(() => scrollToId("#shop", lenis), 40);
  };

  return (
    <div className="mx-auto min-h-screen max-w-[1280px] bg-page shadow-xl shadow-navy/5">
      <Navbar
        selectedCount={totalCount}
        onOpenEnquiryList={() => setDrawerOpen(true)}
        onSearch={onSearch}
        searchQuery={searchQuery}
      />

      <main id="main-content">
        <Hero onShop={() => goShop()} />
        <Collection
          quantities={quantities}
          activeCategory={activeCategory}
          searchQuery={searchQuery}
          onChangeCategory={setActiveCategory}
          onAddToBag={(product) => handleAddToBag(product, 1)}
          onUpdateQty={handleUpdateQty}
          onQuickView={setQuickView}
          onClearSearch={() => setSearchQuery("")}
        />
        <div className="hidden md:block">
          <PhotoStrip />
        </div>
        <Marquee />
        <WhyMidhula />
        <CtaBand onBrowseFeeds={() => goShop("fish-food")} />
        <Process />
        <Reviews />
        <Guides />
        <Faq />
        <Story />
        <Marquee inverse />
      </main>

      <Footer />

      {totalCount > 0 && !drawerOpen && !quickView ? (
        <div className="fixed bottom-5 left-1/2 z-[65] hidden w-[min(92vw,420px)] -translate-x-1/2 overflow-hidden rounded-full bg-navy text-white shadow-xl md:flex">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="flex flex-1 items-center gap-3 px-5 py-3 text-left"
          >
            <IconBag className="size-5" />
            <span className="text-sm font-semibold">{totalCount} in bag</span>
          </button>
          <a
            href={checkoutHref}
            target="_blank"
            rel="noreferrer"
            className="m-1.5 flex items-center gap-2 rounded-full bg-white px-4 text-sm font-semibold text-navy"
          >
            <IconWhatsApp className="size-4" />
            Checkout
          </a>
        </div>
      ) : null}

      {!drawerOpen && !quickView ? (
        <nav
          className="fixed inset-x-0 bottom-0 z-[65] border-t border-line bg-page/95 backdrop-blur-md md:hidden"
          aria-label="Mobile shortcuts"
        >
          <div className="grid grid-cols-3 px-2 pt-1.5 pb-[max(0.4rem,env(safe-area-inset-bottom))]">
            <button
              type="button"
              onClick={() => goShop()}
              className="flex min-h-12 flex-col items-center justify-center gap-0.5 text-[11px] font-semibold text-navy"
            >
              Shop
            </button>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="relative flex min-h-12 flex-col items-center justify-center gap-0.5 text-[11px] font-semibold text-navy"
            >
              <span className="flex items-center gap-1">
                <IconBag className="size-4" />
                Bag
              </span>
              {totalCount > 0 ? (
                <span className="absolute right-[22%] top-1 grid min-w-4 place-items-center rounded-full bg-navy px-1 text-[9px] font-bold leading-4 text-white">
                  {totalCount}
                </span>
              ) : null}
            </button>
            <a
              href={totalCount > 0 ? checkoutHref : BRAND_INFO.defaultWhatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="flex min-h-12 flex-col items-center justify-center gap-0.5 text-[11px] font-semibold text-navy"
            >
              <span className="flex items-center gap-1">
                <IconWhatsApp className="size-4" />
                {totalCount > 0 ? "Checkout" : "WhatsApp"}
              </span>
            </a>
          </div>
        </nav>
      ) : null}

      <EnquiryDrawer
        selectedItems={selectedItems}
        totalCount={totalCount}
        isOpen={drawerOpen}
        toastDismissed={toastDismissed}
        onDismissToast={() => setToastDismissed(true)}
        onClose={() => setDrawerOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={(id) =>
          setQuantities((prev) => {
            const next = { ...prev };
            delete next[id];
            return next;
          })
        }
        onClearAll={() => {
          setQuantities({});
          setDrawerOpen(false);
        }}
        checkoutHref={checkoutHref}
        onBrowseShop={() => {
          setDrawerOpen(false);
          goShop();
        }}
      />

      <QuickView
        product={quickView}
        currentQty={quickView ? (quantities[quickView.id] ?? 0) : 0}
        onClose={() => setQuickView(null)}
        onAddOrUpdate={handleAddOrUpdate}
      />
    </div>
  );
}

export function HomePageClient() {
  return (
    <SmoothScrollProvider>
      <SiteInner />
    </SmoothScrollProvider>
  );
}
