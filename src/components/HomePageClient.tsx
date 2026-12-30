"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useState } from "react";
import {
  FISH_COLLECTION,
  BRAND_INFO,
  type FishCategory,
  type FishItem,
} from "@/data/farmData";
import { SmoothScrollProvider, useSmoothScroll } from "./SmoothScroll";
import { Collection } from "./Collection";
import { Community } from "./Community";
import { Compare } from "./Compare";
import { CtaBand } from "./CtaBand";
import { Cursor } from "./Cursor";
import { EnquiryDrawer } from "./EnquiryDrawer";
import { FarmGallery } from "./FarmGallery";
import { Footer } from "./Footer";
import { Guides } from "./Guides";
import { Hero } from "./Hero";
import { Manifesto } from "./Manifesto";
import { Marquee } from "./Marquee";
import { Navbar } from "./Navbar";
import { Preloader } from "./Preloader";
import { Process } from "./Process";
import { QuickView } from "./QuickView";
import { StatBand } from "./StatBand";
import { Story } from "./Story";
import { IconWhatsApp, ScrollProgress } from "./ui";
import { Audience } from "./Audience";
import { WhyMidhula } from "./WhyMidhula";

const STORAGE_KEY = "mfh-enquiry-quantities";

function SiteInner() {
  const lenis = useSmoothScroll();
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [hydrated, setHydrated] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toastDismissed, setToastDismissed] = useState(false);
  const [activeCategory, setActiveCategory] = useState<FishCategory>("All");
  const [quickViewFish, setQuickViewFish] = useState<FishItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [started, setStarted] = useState(false);
  const [showWhatsApp, setShowWhatsApp] = useState(false);

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (v) => setShowWhatsApp(v > 700));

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
      if (Object.keys(saved).length > 0) {
        setQuantities(saved);
      }
      setHydrated(true);
    });
    return () => window.cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(quantities));
    } catch {
      // ignore storage errors
    }
  }, [quantities, hydrated]);

  useEffect(() => {
    if (!lenis) return;
    if (loading) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [loading, lenis]);

  const selectedItems = FISH_COLLECTION.filter(
    (item) => (quantities[item.id] ?? 0) > 0
  ).map((fish) => ({ fish, qty: quantities[fish.id] }));
  const totalCount = selectedItems.reduce((sum, entry) => sum + entry.qty, 0);

  const handleToggleSelect = (fish: FishItem) => {
    setToastDismissed(false);
    setQuantities((prev) => {
      const next = { ...prev };
      if ((next[fish.id] ?? 0) > 0) {
        delete next[fish.id];
      } else {
        next[fish.id] = 1;
      }
      return next;
    });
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

  const handleRemoveItem = (id: string) => {
    setQuantities((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  const handleClearAll = () => {
    setQuantities({});
    setDrawerOpen(false);
  };

  const handlePreloaderDone = () => {
    setLoading(false);
    window.setTimeout(() => setStarted(true), 500);
  };

  return (
    <div className="flex min-h-screen flex-col">
      <ScrollProgress />
      <Cursor />

      <Navbar
        selectedCount={totalCount}
        onOpenEnquiryList={() => setDrawerOpen(true)}
      />

      <main id="main-content" className="flex-1">
        <Hero started={started} />
        <Marquee />
        <Manifesto />
        <WhyMidhula />
        <StatBand />
        <Collection
          quantities={quantities}
          activeCategory={activeCategory}
          onChangeCategory={setActiveCategory}
          onToggleSelect={handleToggleSelect}
          onQuickView={setQuickViewFish}
        />
        <FarmGallery />
        <Process />
        <Audience />
        <Compare />
        <Guides />
        <Story />
        <Community />
        <Marquee inverse />
        <CtaBand />
      </main>

      <Footer />

      <AnimatePresence>
        {showWhatsApp && !loading && (
          <motion.a
            initial={{ opacity: 0, y: 30, scale: 0.6 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.6 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            href={BRAND_INFO.defaultWhatsappUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Chat on WhatsApp"
            data-cursor="Chat"
            className="fixed bottom-6 right-6 z-[65]"
          >
            <span className="absolute inset-0 rounded-full bg-lime animate-pulse-ring" aria-hidden="true" />
            <span className="relative grid size-14 place-items-center rounded-full bg-lime text-abyss shadow-[0_16px_50px_-10px_rgba(208,255,113,0.55)]">
              <IconWhatsApp className="size-6" />
            </span>
          </motion.a>
        )}
      </AnimatePresence>

      <EnquiryDrawer
        selectedItems={selectedItems}
        totalCount={totalCount}
        isOpen={drawerOpen}
        toastDismissed={toastDismissed}
        onDismissToast={() => setToastDismissed(true)}
        onClose={() => setDrawerOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearAll={handleClearAll}
      />

      <QuickView
        fish={quickViewFish}
        currentQty={quickViewFish ? (quantities[quickViewFish.id] ?? 0) : 0}
        onClose={() => setQuickViewFish(null)}
        onAddOrUpdate={handleAddOrUpdate}
      />

      <AnimatePresence>
        {loading && <Preloader onDone={handlePreloaderDone} />}
      </AnimatePresence>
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
