"use client";

import { useEffect, useMemo, useState } from "react";
import {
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

      <main id="main-content" className={totalCount > 0 ? "pb-24" : undefined}>
        <Hero onShop={() => goShop("All")} />
        <Marquee />
        <WhyMidhula />
        <PhotoStrip />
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
        <CtaBand onBrowseFeeds={() => goShop("Live Food & Feeds")} />
        <Process />
        <Guides />
        <Story />
        <Marquee inverse />
      </main>

      <Footer />

      {totalCount > 0 ? (
        <div className="fixed bottom-5 left-1/2 z-[65] flex w-[min(92vw,420px)] -translate-x-1/2 overflow-hidden rounded-full bg-navy text-white shadow-xl">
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
