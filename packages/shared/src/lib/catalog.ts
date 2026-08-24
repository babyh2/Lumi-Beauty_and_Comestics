import rawProducts from "../data/products.json";
import type { Product } from "../types/product";
import { SHADE_FAMILIES } from "./shades";
import { decodeEntities } from "./format";

interface RawColor {
  colour_name: string;
  hex_value: string | null;
}

interface RawProduct {
  id: number;
  name: string;
  brand: string;
  price: number;
  currency: string;
  image_link: string;
  thumbnail: string;
  description: string | null;
  category: string | null;
  rating: number | null;
  product_type: string;
  tag_list: string[];
  product_colors: RawColor[];
}

function titleCase(s: string): string {
  return s
    .replace(/_/g, " ")
    .split(" ")
    .map((w) => (w ? w[0].toUpperCase() + w.slice(1) : w))
    .join(" ");
}

function cleanImageUrl(url: string): string {
  if (!url) return url;
  if (url.startsWith("//")) return "https:" + url;
  if (url.startsWith("http:")) return "https:" + url.slice(5);
  return url;
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "");
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  const n = parseInt(full, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

const SHADE_FAMILY_RGB = SHADE_FAMILIES.map((f) => ({ name: f.name, rgb: hexToRgb(f.hex) }));

function nearestShadeFamily(hex: string): string {
  const [r, g, b] = hexToRgb(hex);
  let best = SHADE_FAMILY_RGB[0].name;
  let bestDist = Infinity;
  for (const f of SHADE_FAMILY_RGB) {
    const d = (r - f.rgb[0]) ** 2 + (g - f.rgb[1]) ** 2 + (b - f.rgb[2]) ** 2;
    if (d < bestDist) {
      bestDist = d;
      best = f.name;
    }
  }
  return best;
}

// Deterministic pseudo-random hash so the same products always land on the
// same sale/stock bucket across renders/builds instead of flickering.
function hashString(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

const SALE_SHARE = 20; // ~20% of the catalog is on sale
const SALE_DISCOUNTS = [10, 15, 20, 25, 30, 35];

function saleCompareAtPrice(p: RawProduct): number | undefined {
  const h = hashString(`${p.id}-${p.name}`);
  if (h % 100 >= SALE_SHARE) return undefined;
  const pct = SALE_DISCOUNTS[h % SALE_DISCOUNTS.length];
  return Math.round((p.price / (1 - pct / 100)) * 100) / 100;
}

function stockFor(p: RawProduct): number {
  const h = hashString(`stock-${p.id}`);
  const bucket = h % 100;
  if (bucket < 2) return 0; // ~2% out of stock
  if (bucket < 6) return 1 + (h % 14); // ~4% low stock: 1-14
  return 15 + (h % 186); // rest: 15-200
}

function normalize(p: RawProduct): Product {
  const colors = (p.product_colors ?? [])
    .filter((c): c is RawColor & { hex_value: string } => !!c.hex_value)
    .map((c) => ({ hex: c.hex_value, name: decodeEntities(c.colour_name) }));
  return {
    id: String(p.id),
    brand: titleCase(p.brand),
    brandSlug: p.brand.toLowerCase(),
    name: decodeEntities(p.name),
    price: p.price,
    compareAtPrice: saleCompareAtPrice(p),
    currency: p.currency,
    rating: p.rating,
    category: titleCase(p.category ?? p.product_type),
    productType: titleCase(p.product_type),
    productTypeSlug: p.product_type,
    image: cleanImageUrl(p.image_link),
    thumbnail: cleanImageUrl(p.thumbnail),
    colors,
    shadeFamilies: [...new Set(colors.map((c) => nearestShadeFamily(c.hex)))],
    description: p.description ? decodeEntities(p.description) : "",
    tags: (p.tag_list ?? []).map((t) => titleCase(t.toLowerCase())),
    inStock: stockFor(p),
  };
}

export const ALL_PRODUCTS: Product[] = (rawProducts as RawProduct[]).map(normalize);

const byId = new Map(ALL_PRODUCTS.map((p) => [p.id, p]));

export function getProduct(id: string): Product | undefined {
  return byId.get(id);
}

export function relatedProducts(id: string, count = 4): Product[] {
  const current = byId.get(id);
  if (!current) return [];
  const sameType = ALL_PRODUCTS.filter((p) => p.id !== id && p.productTypeSlug === current.productTypeSlug);
  const pool = sameType.length >= count ? sameType : ALL_PRODUCTS.filter((p) => p.id !== id);
  return pool.slice(0, count);
}

export interface FacetCount {
  value: string;
  label: string;
  count: number;
}

export const AVG_RATING = (() => {
  const rated = ALL_PRODUCTS.filter((p) => p.rating != null);
  return rated.reduce((sum, p) => sum + (p.rating as number), 0) / rated.length;
})();

export const PRICE_BOUNDS = ALL_PRODUCTS.reduce(
  (acc, p) => ({ min: Math.min(acc.min, p.price), max: Math.max(acc.max, p.price) }),
  { min: Infinity, max: 0 }
);

export const BRAND_FACETS: FacetCount[] = (() => {
  const counts = new Map<string, { label: string; count: number }>();
  for (const p of ALL_PRODUCTS) {
    const entry = counts.get(p.brandSlug);
    if (entry) entry.count++;
    else counts.set(p.brandSlug, { label: p.brand, count: 1 });
  }
  return [...counts.entries()]
    .map(([value, { label, count }]) => ({ value, label, count }))
    .sort((a, b) => b.count - a.count);
})();

export const TYPE_FACETS: FacetCount[] = (() => {
  const counts = new Map<string, { label: string; count: number }>();
  for (const p of ALL_PRODUCTS) {
    const entry = counts.get(p.productTypeSlug);
    if (entry) entry.count++;
    else counts.set(p.productTypeSlug, { label: p.productType, count: 1 });
  }
  return [...counts.entries()]
    .map(([value, { label, count }]) => ({ value, label, count }))
    .sort((a, b) => b.count - a.count);
})();

export const TAG_FACETS: FacetCount[] = (() => {
  const counts = new Map<string, number>();
  for (const p of ALL_PRODUCTS) {
    for (const t of p.tags) counts.set(t, (counts.get(t) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([value, count]) => ({ value: value.toLowerCase(), label: value, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 8);
})();

export interface CatalogQuery {
  q?: string;
  brands?: string[];
  types?: string[];
  tags?: string[];
  shades?: string[];
  priceMin?: number;
  priceMax?: number;
  ratingMin?: number;
  sort?: string;
  page?: number;
  perPage?: number;
}

export interface CatalogResult {
  items: Product[];
  total: number;
  page: number;
  totalPages: number;
}

export function queryProducts(query: CatalogQuery): CatalogResult {
  const {
    q,
    brands = [],
    types = [],
    tags = [],
    shades = [],
    priceMin,
    priceMax,
    ratingMin,
    sort = "Most popular",
    page = 1,
    perPage = 24,
  } = query;

  let items = ALL_PRODUCTS;

  if (q) {
    const needle = q.toLowerCase();
    items = items.filter(
      (p) =>
        p.name.toLowerCase().includes(needle) ||
        p.brand.toLowerCase().includes(needle) ||
        p.productType.toLowerCase().includes(needle) ||
        p.category.toLowerCase().includes(needle)
    );
  }
  if (brands.length) items = items.filter((p) => brands.includes(p.brandSlug));
  if (types.length) items = items.filter((p) => types.includes(p.productTypeSlug));
  if (tags.length) items = items.filter((p) => tags.some((t) => p.tags.map((x) => x.toLowerCase()).includes(t)));
  if (shades.length) items = items.filter((p) => shades.some((s) => p.shadeFamilies.includes(s)));
  if (priceMin != null) items = items.filter((p) => p.price >= priceMin);
  if (priceMax != null) items = items.filter((p) => p.price <= priceMax);
  if (ratingMin != null) items = items.filter((p) => (p.rating ?? 0) >= ratingMin);

  items = [...items];
  if (sort === "Price: low to high") items.sort((a, b) => a.price - b.price);
  else if (sort === "Price: high to low") items.sort((a, b) => b.price - a.price);
  else if (sort === "Highest rated") items.sort((a, b) => (b.rating ?? -1) - (a.rating ?? -1));
  else if (sort === "Newest") items.sort((a, b) => Number(b.id) - Number(a.id));
  else items.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0) || Number(a.id) - Number(b.id));

  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / perPage));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * perPage;

  return { items: items.slice(start, start + perPage), total, page: safePage, totalPages };
}

export function bestsellers(count = 8): Product[] {
  return queryProducts({ sort: "Highest rated", perPage: count }).items;
}

export function newArrivals(count = 8): Product[] {
  return queryProducts({ sort: "Newest", perPage: count }).items;
}

export function onSale(count = 8): Product[] {
  const discounted = ALL_PRODUCTS.filter((p) => p.compareAtPrice != null);
  return [...discounted]
    .sort((a, b) => {
      const pctA = (a.compareAtPrice! - a.price) / a.compareAtPrice!;
      const pctB = (b.compareAtPrice! - b.price) / b.compareAtPrice!;
      return pctB - pctA;
    })
    .slice(0, count);
}

export function crueltyFree(count = 8): Product[] {
  return queryProducts({ tags: ["cruelty free"], perPage: count }).items;
}

export function recommended(count = 4): Product[] {
  const exclude = new Set([...bestsellers(8), ...newArrivals(4)].map((p) => p.id));
  return [...ALL_PRODUCTS]
    .sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0))
    .filter((p) => !exclude.has(p.id))
    .slice(0, count);
}

export function outOfStockCount(): number {
  return ALL_PRODUCTS.filter((p) => p.inStock === 0).length;
}

export function lowStockCount(threshold = 15): number {
  return ALL_PRODUCTS.filter((p) => p.inStock > 0 && p.inStock < threshold).length;
}
