import { PRODUCT_KEYWORDS } from "@/data/productKeywords";

// Shared product search: accent-insensitive, typo-tolerant, typing-friendly, and ranked
// so that name matches come before category or alias matches.

type Searchable = { id: string; name: string; category: string; subcategory?: string | null; unit?: string };

export function normalise(s: string): string {
  return s
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function tokens(s: string): string[] {
  const n = normalise(s);
  return n ? n.split(" ") : [];
}

// Optimal string alignment distance: counts insertions, deletions, substitutions and adjacent swaps.
function editDistance(a: string, b: string): number {
  const rows = a.length + 1;
  const cols = b.length + 1;
  const d: number[][] = Array.from({ length: rows }, () => new Array<number>(cols).fill(0));
  for (let i = 0; i < rows; i++) d[i][0] = i;
  for (let j = 0; j < cols; j++) d[0][j] = j;
  for (let i = 1; i < rows; i++) {
    for (let j = 1; j < cols; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      }
    }
  }
  return d[a.length][b.length];
}

// How many typos a query word may have, by length: short words must be exact.
function allowedTypos(word: string): number {
  if (word.length <= 3) return 0;
  if (word.length <= 6) return 1;
  return 2;
}

// Light plural handling so "guppy" and "guppies", or "platy" and "platies", match.
function stem(w: string): string {
  if (w.length > 4 && w.endsWith("ies")) return `${w.slice(0, -3)}y`;
  if (w.length > 3 && w.endsWith("s") && !w.endsWith("ss")) return w.slice(0, -1);
  return w;
}

function wordMatches(rawQuery: string, rawWord: string): boolean {
  const query = stem(rawQuery);
  const word = stem(rawWord);
  if (word === query) return true;
  // Typing in progress: "gup" finds "guppy".
  if (query.length >= 3 && word.startsWith(query)) return true;
  const max = allowedTypos(query);
  if (max === 0) return false;
  // Typos must keep the first letter: "gupy" finds "guppy", but "feed" does not find "weed".
  if (query[0] !== word[0]) return false;
  return editDistance(query, word) <= max;
}

type Index = { name: string[]; category: string[]; alias: string[] };
const indexCache = new WeakMap<Searchable, Index>();

function indexOf(p: Searchable): Index {
  const cached = indexCache.get(p);
  if (cached) return cached;
  const aliases = PRODUCT_KEYWORDS[p.id] ?? [];
  const index: Index = {
    name: tokens(p.name),
    category: tokens(`${p.category} ${p.subcategory ?? ""} ${p.unit ?? ""}`),
    alias: tokens(aliases.join(" ")),
  };
  indexCache.set(p, index);
  return index;
}

// Score for one product against all query words. Each word must match somewhere.
// Name and category hits score the same; aliases score less. Returns null when a word misses.
function scoreProduct(p: Searchable, queryWords: string[]): number | null {
  const idx = indexOf(p);
  let total = 0;
  for (const qw of queryWords) {
    if (idx.name.some((w) => wordMatches(qw, w))) total += 3;
    else if (idx.category.some((w) => wordMatches(qw, w))) total += 3;
    else if (idx.alias.some((w) => wordMatches(qw, w))) total += 1;
    else return null;
  }
  return total;
}

export function rankProducts<T extends Searchable>(list: T[], query: string): T[] {
  const queryWords = tokens(query);
  if (queryWords.length === 0) return list;
  const scored: { p: T; score: number; order: number }[] = [];
  list.forEach((p, order) => {
    const score = scoreProduct(p, queryWords);
    if (score !== null) scored.push({ p, score, order });
  });
  scored.sort((a, b) => b.score - a.score || a.order - b.order);
  return scored.map((s) => s.p);
}
