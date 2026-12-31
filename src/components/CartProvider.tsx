"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  buildBagWhatsApp,
  CATALOGUE_PRODUCTS,
  formatPrice,
  lineListed,
  type CatalogueProduct,
} from "@/lib/catalogue";

const STORAGE_KEY = "mfh-enquiry-quantities";

export type BagLine = {
  fish: {
    id: string;
    name: string;
    imageSrc: string;
    imageAlt: string;
    availabilityLabel: string;
    category: string;
    unit: string;
    minPrice: number;
    maxPrice: number;
    hasRange: boolean;
    line: string;
  };
  qty: number;
};

type CartContextValue = {
  quantities: Record<string, number>;
  selectedItems: BagLine[];
  totalCount: number;
  listedTotal: string;
  checkoutHref: string;
  drawerOpen: boolean;
  toastDismissed: boolean;
  setDrawerOpen: (open: boolean) => void;
  dismissToast: () => void;
  add: (product: CatalogueProduct, extra?: number) => void;
  setQty: (product: CatalogueProduct, qty: number) => void;
  update: (id: string, delta: number) => void;
  remove: (id: string) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [hydrated, setHydrated] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toastDismissed, setToastDismissed] = useState(false);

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

  const add = useCallback((product: CatalogueProduct, extra = 1) => {
    setToastDismissed(false);
    setQuantities((prev) => ({
      ...prev,
      [product.id]: Math.min(99, (prev[product.id] ?? 0) + extra),
    }));
  }, []);

  const setQty = useCallback((product: CatalogueProduct, qty: number) => {
    setToastDismissed(false);
    setQuantities((prev) => ({
      ...prev,
      [product.id]: Math.max(1, Math.min(99, qty)),
    }));
  }, []);

  const update = useCallback((id: string, delta: number) => {
    setQuantities((prev) => {
      const nextQty = (prev[id] ?? 0) + delta;
      if (nextQty <= 0) {
        const next = { ...prev };
        delete next[id];
        return next;
      }
      return { ...prev, [id]: Math.min(99, nextQty) };
    });
  }, []);

  const remove = useCallback((id: string) => {
    setQuantities((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  }, []);

  const clear = useCallback(() => {
    setQuantities({});
    setDrawerOpen(false);
  }, []);

  const selectedItems = useMemo(
    () =>
      CATALOGUE_PRODUCTS.filter((item) => (quantities[item.id] ?? 0) > 0).map((product) => ({
        fish: {
          id: product.id,
          name: product.name,
          imageSrc: product.images[0] ?? "",
          imageAlt: product.name,
          availabilityLabel: formatPrice(product),
          category: product.category,
          unit: product.unit,
          minPrice: product.minPrice,
          maxPrice: product.maxPrice,
          hasRange: product.hasRange,
          line: lineListed(product.minPrice, product.maxPrice, product.hasRange, quantities[product.id]),
        },
        qty: quantities[product.id],
      })),
    [quantities]
  );

  const totalCount = selectedItems.reduce((sum, entry) => sum + entry.qty, 0);
  const listedMin = selectedItems.reduce((s, i) => s + i.fish.minPrice * i.qty, 0);
  const listedMax = selectedItems.reduce((s, i) => s + i.fish.maxPrice * i.qty, 0);
  const listedTotal = selectedItems.some((i) => i.fish.hasRange)
    ? `₹${listedMin}–₹${listedMax}`
    : `₹${listedMin}`;

  const checkoutHref = useMemo(
    () =>
      buildBagWhatsApp(
        selectedItems.map(({ fish, qty }) => ({
          name: fish.name,
          category: fish.category,
          unit: fish.unit,
          qty,
          listed: fish.availabilityLabel,
          line: fish.line,
          minPrice: fish.minPrice,
          maxPrice: fish.maxPrice,
          hasRange: fish.hasRange,
        }))
      ),
    [selectedItems]
  );

  const value = useMemo(
    () => ({
      quantities,
      selectedItems,
      totalCount,
      listedTotal,
      checkoutHref,
      drawerOpen,
      toastDismissed,
      setDrawerOpen,
      dismissToast: () => setToastDismissed(true),
      add,
      setQty,
      update,
      remove,
      clear,
    }),
    [
      quantities,
      selectedItems,
      totalCount,
      listedTotal,
      checkoutHref,
      drawerOpen,
      toastDismissed,
      add,
      setQty,
      update,
      remove,
      clear,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
