"use client";

import { useState } from "react";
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
import { CustomCursor, ScrollProgressRail } from "./ShapeUI";
import { SocialSection } from "./SocialSection";
import { SpeciesAtlas } from "./SpeciesAtlas";
import { TrustStrip } from "./TrustStrip";

export function HomePageClient() {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<FishCategory>("All");

  const selectedItems = FISH_COLLECTION.filter((item) =>
    selectedIds.includes(item.id)
  );

  const handleToggleSelect = (fish: FishItem) => {
    setSelectedIds((prev) =>
      prev.includes(fish.id)
        ? prev.filter((id) => id !== fish.id)
        : [...prev, fish.id]
    );
  };

  const handleRemoveItem = (id: string) => {
    setSelectedIds((prev) => prev.filter((item) => item !== id));
  };

  const handleClearAll = () => {
    setSelectedIds([]);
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
        selectedCount={selectedItems.length}
        onOpenEnquiryList={() => setDrawerOpen(true)}
      />

      <main id="main-content" className="flex-1">
        <HeroSection />
        <TrustStrip />
        <SpeciesAtlas onSelectCategory={handleAtlasSelectCategory} />
        <CollectionSection
          selectedIds={selectedIds}
          activeCategory={activeCategory}
          onChangeCategory={setActiveCategory}
          onToggleSelect={handleToggleSelect}
        />
        <FarmStorySection />
        <DeliverySection />
        <GuidesSection />
        <SocialSection />
      </main>

      <ContactFooter />

      <EnquiryDrawer
        selectedItems={selectedItems}
        isOpen={drawerOpen}
        onOpen={() => setDrawerOpen(true)}
        onClose={() => setDrawerOpen(false)}
        onRemoveItem={handleRemoveItem}
        onClearAll={handleClearAll}
      />
    </div>
  );
}
