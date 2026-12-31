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

export function toggleWish(id: string): string[] {
  const ids = readIds(WISH_KEY);
  const next = ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id];
  writeIds(WISH_KEY, next);
  return next;
}

export function pushRecent(id: string): string[] {
  const ids = readIds(RECENT_KEY).filter((x) => x !== id);
  const next = [id, ...ids].slice(0, 8);
  writeIds(RECENT_KEY, next);
  return next;
}
