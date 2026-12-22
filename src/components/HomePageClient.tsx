"use client";

import { useEffect, useState } from "react";
import {
  FISH_COLLECTION,
  type FishCategory,
  type FishItem,
} from "@/data/farmData";
import { CollectionSection } from "./CollectionSection";
import { ContactFooter } from "./ContactFooter";
import { DeliverySection } from "./DeliverySection";
import { EnquiryDrawer } from "./EnquiryDrawer";
import { FarmStorySection } from "./FarmStorySection";
import { GuidesSection } from "./GuidesSection";
import { HeroSection } from "./HeroSection";
import { Navbar } from "./Navbar";
import { QuickViewModal } from "./QuickViewModal";
import { CustomCursor, ScrollProgressRail } from "./ShapeUI";
import { SocialSection } from "./SocialSection";
import { SpeciesAtlas } from "./SpeciesAtlas";
import { TrustStrip } from "./TrustStrip";

const STORAGE_KEY = "mfh-enquiry-quantities";

export function HomePageClient() {
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [hydrated, setHydrated] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toastDismissed, setToastDismissed] = useState(false);
  const [activeCategory, setActiveCategory] = useState<FishCategory>("All");
  const [quickViewFish, setQuickViewFish] = useState<FishItem | null>(null);

  // Hydrate enquiry quantities from localStorage safely after mount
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

  // Persist enquiry quantities to localStorage whenever changed after hydration
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(quantities));
    } catch {
      // ignore storage errors
    }
  }, [quantities, hydrated]);

  const selectedItems = FISH_COLLECTION.filter(
    (item) => (quantities[item.id] ?? 0) > 0
  ).map((fish) => ({
    fish,
    qty: quantities[fish.id],
  }));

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

  const handleAtlasSelectCategory = (category: FishCategory) => {
    setActiveCategory(category);
    const section = document.getElementById("collection");
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      <ScrollProgressRail />
      <CustomCursor />

      <Navbar
        selectedCount={totalCount}
        onOpenEnquiryList={() => setDrawerOpen(true)}
      />

      <main id="main-content" className="flex-1">
        <HeroSection />
        <TrustStrip />
        <SpeciesAtlas onSelectCategory={handleAtlasSelectCategory} />
        <CollectionSection
          quantities={quantities}
          activeCategory={activeCategory}
          onChangeCategory={setActiveCategory}
          onToggleSelect={handleToggleSelect}
          onQuickView={setQuickViewFish}
        />
        <FarmStorySection />
        <DeliverySection />
        <GuidesSection />
        <SocialSection />
      </main>

      <ContactFooter />

      <EnquiryDrawer
        selectedItems={selectedItems}
        totalCount={totalCount}
        isOpen={drawerOpen}
        toastDismissed={toastDismissed}
        onDismissToast={() => setToastDismissed(true)}
        onOpen={() => setDrawerOpen(true)}
        onClose={() => setDrawerOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearAll={handleClearAll}
      />

      <QuickViewModal
        key={quickViewFish?.id ?? "closed"}
        fish={quickViewFish}
        currentQty={quickViewFish ? (quantities[quickViewFish.id] ?? 0) : 0}
        onClose={() => setQuickViewFish(null)}
        onAddOrUpdate={handleAddOrUpdate}
      />
    </div>
  );
}
