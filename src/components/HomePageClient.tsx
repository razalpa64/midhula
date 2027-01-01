"use client";

import { useEffect, useRef, useState } from "react";
import type { CatalogueProduct } from "@/lib/catalogue";
import { useCart } from "./CartProvider";
import { CategoryTiles } from "./CategoryTiles";
import { Collection } from "./Collection";
import { CtaBand } from "./CtaBand";
import { Faq } from "./Faq";
import { Guides } from "./Guides";
import { AboutStory } from "./AboutStory";
import { Hero } from "./Hero";
import { HowItWorks } from "./HowItWorks";
import { PublicShell } from "./PublicShell";
import { QuickView } from "./QuickView";
import { Reviews } from "./Reviews";
import { WhyMidhula } from "./WhyMidhula";
import { useSmoothScroll } from "./SmoothScroll";

function scrollToId(id: string, lenis: ReturnType<typeof useSmoothScroll>) {
  const el = document.querySelector(id);
  if (!el) return;
  if (lenis) lenis.scrollTo(el as HTMLElement, { offset: -80, duration: 1.1 });
  else (el as HTMLElement).scrollIntoView({ behavior: "smooth" });
}

function HomeBody({
  searchQuery,
  setSearchQuery,
  activeCategory,
  setActiveCategory,
}: {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  activeCategory: string;
  setActiveCategory: (slug: string) => void;
}) {
  const cart = useCart();
  const lenis = useSmoothScroll();
  const [quickView, setQuickView] = useState<CatalogueProduct | null>(null);

  // Apply ?q= and ?cat= once, on arrival. Without this guard the effect re-runs when Lenis
  // finishes starting on desktop and overwrites whatever the visitor has searched since.
  const arrivedRef = useRef(false);
  useEffect(() => {
    if (arrivedRef.current) return;
    arrivedRef.current = true;
    const params = new URLSearchParams(window.location.search);
    const qq = params.get("q");
    const cc = params.get("cat");
    if (qq) setSearchQuery(qq);
    if (cc) setActiveCategory(cc);
    const goShopHash =
      window.location.hash === "#shop" ||
      window.location.hash === "#collection" ||
      qq ||
      cc;
    if (goShopHash) {
      window.setTimeout(() => scrollToId("#shop", lenis), 80);
    }
  }, [lenis, setSearchQuery, setActiveCategory]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (quickView) setQuickView(null);
      else if (cart.drawerOpen) cart.setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [quickView, cart]);

  const goShop = (categorySlug = "") => {
    setSearchQuery("");
    setActiveCategory(categorySlug);
    window.setTimeout(() => scrollToId("#shop", lenis), 40);
  };

  return (
    <>
      <main id="main-content">
        <Hero onShop={() => goShop()} />
        <CategoryTiles
          active={activeCategory}
          onPick={(slug) => {
            setSearchQuery("");
            setActiveCategory(slug);
            window.setTimeout(() => scrollToId("#shop", lenis), 40);
          }}
        />
        <Collection
          quantities={cart.quantities}
          activeCategory={activeCategory}
          searchQuery={searchQuery}
          onChangeCategory={setActiveCategory}
          onAddToBag={(product) => cart.add(product, 1)}
          onUpdateQty={cart.update}
          onQuickView={setQuickView}
          onClearSearch={() => setSearchQuery("")}
        />
        <HowItWorks />
        <WhyMidhula />
        <AboutStory />
        <Guides />
        <Reviews preview />
        <Faq preview />
        <div className="hidden md:block">
          <CtaBand onBrowseFeeds={() => goShop("fish-food")} />
        </div>
      </main>
      <QuickView
        product={quickView}
        currentQty={quickView ? (cart.quantities[quickView.id] ?? 0) : 0}
        onClose={() => setQuickView(null)}
        onAddOrUpdate={cart.setQty}
      />
    </>
  );
}

export function HomePageClient() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("");

  const onSearch = (query: string) => {
    setSearchQuery(query);
    setActiveCategory("");
  };

  return (
    <PublicShell onSearch={onSearch} searchQuery={searchQuery}>
      <HomeBody
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
      />
    </PublicShell>
  );
}
