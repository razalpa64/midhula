"use client";

import { useEffect, useMemo, useState } from "react";
import {
  BRAND_INFO,
  FISH_COLLECTION,
  buildBagEnquiryMessage,
  buildWhatsAppUrl,
  type FishCategory,
  type FishItem,
} from "@/data/farmData";
import { SmoothScrollProvider, useSmoothScroll } from "./SmoothScroll";
import { Collection } from "./Collection";
import { CtaBand } from "./CtaBand";
import { EnquiryDrawer } from "./EnquiryDrawer";
import { Footer } from "./Footer";
import { Guides } from "./Guides";
import { Hero } from "./Hero";
import { Marquee, PhotoStrip } from "./Marquee";
import { Navbar } from "./Navbar";
import { Process } from "./Process";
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
  const [activeCategory, setActiveCategory] = useState<FishCategory>("All");
  const [quickViewFish, setQuickViewFish] = useState<FishItem | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    let saved: Record<string, number> = {};
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Record<string, unknown>;
        Object.entries(parsed).forEach(([id, val]) => {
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
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (quickViewFish) setQuickViewFish(null);
      else if (drawerOpen) setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [quickViewFish, drawerOpen]);

  const selectedItems = FISH_COLLECTION.filter(
    (item) => (quantities[item.id] ?? 0) > 0
  ).map((fish) => ({ fish, qty: quantities[fish.id] }));
  const totalCount = selectedItems.reduce((sum, entry) => sum + entry.qty, 0);

  const checkoutHref = useMemo(
    () =>
      buildWhatsAppUrl(
        buildBagEnquiryMessage(
          selectedItems.map(({ fish, qty }) => ({ name: fish.name, qty }))
        )
      ),
    [selectedItems]
  );

  const handleAddToBag = (fish: FishItem, extra = 1) => {
    setToastDismissed(false);
    setQuantities((prev) => ({
      ...prev,
      [fish.id]: Math.min(99, (prev[fish.id] ?? 0) + extra),
    }));
  };

  const handleAddOrUpdate = (fish: FishItem, qty: number) => {
    setToastDismissed(false);
    setQuantities((prev) => ({
      ...prev,
      [fish.id]: Math.max(1, Math.min(99, qty)),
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

  const goShop = (category: FishCategory = "All") => {
    setSearchQuery("");
    setActiveCategory(category);
    window.setTimeout(() => scrollToId("#collection", lenis), 40);
  };

  return (
    <div className="mx-auto min-h-screen max-w-[1280px] bg-page shadow-xl shadow-navy/5">
      <Navbar
        selectedCount={totalCount}
        onOpenEnquiryList={() => setDrawerOpen(true)}
        onSearch={(q) => {
          setSearchQuery(q);
          setActiveCategory("All");
        }}
      />

      <main id="main-content" className="flex flex-col">
        <div className="order-1">
          <Hero onShop={() => goShop("All")} />
        </div>
        <div className="order-2 hidden md:block">
          <Marquee />
        </div>
        <div className="order-3">
          <WhyMidhula />
        </div>
        <div className="order-4 hidden md:block">
          <PhotoStrip />
        </div>
        <div className="order-5">
          <Collection
            quantities={quantities}
            activeCategory={activeCategory}
            searchQuery={searchQuery}
            onChangeCategory={setActiveCategory}
            onAddToBag={(fish) => handleAddToBag(fish, 1)}
            onUpdateQty={handleUpdateQty}
            onQuickView={setQuickViewFish}
            onClearSearch={() => setSearchQuery("")}
          />
        </div>
        <div className="order-6 hidden md:block">
          <CtaBand onBrowseFeeds={() => goShop("Live Food & Feeds")} />
        </div>
        <div className="order-4 md:order-7">
          <Process onShop={() => goShop("All")} />
        </div>
        <div className="order-8">
          <Guides />
        </div>
        <div className="order-9 hidden md:block">
          <Story />
        </div>
        <div className="order-10 hidden md:block">
          <Marquee inverse />
        </div>
      </main>

      <Footer />

      {totalCount > 0 && !drawerOpen && !quickViewFish ? (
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

      {!drawerOpen && !quickViewFish ? (
        <nav
          className="fixed inset-x-0 bottom-0 z-[65] border-t border-line bg-page/95 backdrop-blur-md md:hidden"
          aria-label="Mobile shortcuts"
        >
          <div className="grid grid-cols-3 px-2 pt-1.5 pb-[max(0.4rem,env(safe-area-inset-bottom))]">
            <button
              type="button"
              onClick={() => goShop("All")}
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
          goShop("All");
        }}
      />

      <QuickView
        fish={quickViewFish}
        currentQty={quickViewFish ? (quantities[quickViewFish.id] ?? 0) : 0}
        onClose={() => setQuickViewFish(null)}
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
