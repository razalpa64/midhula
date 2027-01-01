import { useSyncExternalStore } from "react";

export const WISH_KEY = "mfh-catalogue-wishlist";
export const RECENT_KEY = "mfh-recent-products";

export function readIds(key: string): string[] {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

export function writeIds(key: string, ids: string[]) {
  try {
    localStorage.setItem(key, JSON.stringify(ids));
  } catch {
    /* ignore */
  }
}

// Wishlist store: every heart on the page reads from here, so a change in one place
// (card, product page, wishlist) updates all of them at once, and across browser tabs.
const wishListeners = new Set<() => void>();
let wishCache: string[] | null = null;
const EMPTY: string[] = [];

function getWishSnapshot(): string[] {
  if (wishCache === null) wishCache = readIds(WISH_KEY);
  return wishCache;
}

function emitWish() {
  wishCache = null;
  wishListeners.forEach((listener) => listener());
}

function subscribeWish(listener: () => void) {
  // Drop any cached copy: the list may have changed in another tab while nothing was listening.
  wishCache = null;
  wishListeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === WISH_KEY || e.key === null) emitWish();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    wishListeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function useWishlistIds(): string[] {
  // The server has no saved items, so the first render matches and saved hearts appear after hydration.
  return useSyncExternalStore(subscribeWish, getWishSnapshot, () => EMPTY);
}

export function toggleWish(id: string): string[] {
  const ids = readIds(WISH_KEY);
  const next = ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id];
  writeIds(WISH_KEY, next);
  emitWish();
  return next;
}

export function pushRecent(id: string): string[] {
  const ids = readIds(RECENT_KEY).filter((x) => x !== id);
  const next = [id, ...ids].slice(0, 8);
  writeIds(RECENT_KEY, next);
  return next;
}
