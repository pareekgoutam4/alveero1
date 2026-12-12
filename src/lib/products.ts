import data from "../../data/products.json";
import { CATEGORIES, type Category } from "./content";

export type Product = {
  slug: string;
  name: string;
  code: string | null;
  category: string;
  tagline: string;
  description: string;
  caption: string;
  spec: [string, string][];
  features: string[];
  images: { main: string; profile: string; card: string };
  previousName?: string;
};

export const PRODUCTS = data.products as Product[];
export const CAT: Record<string, Category> = Object.fromEntries(CATEGORIES.map((c) => [c.slug, c]));

export const bySlug = (slug: string) => PRODUCTS.find((p) => p.slug === slug);
export const inCategory = (slug: string) => PRODUCTS.filter((p) => p.category === slug);

export function specValue(p: Product, key: string): string | undefined {
  return p.spec.find(([k]) => k === key)?.[1];
}

export function highlights(p: Product): [string, string][] {
  const r: [string, string | undefined][] =
    p.category === "sliding-windows"
      ? [["Max height", specValue(p, "Maximum Height")], ["Glass", specValue(p, "Glass Thickness")], ["Tracks", "2 or 3"]]
      : [["Type", specValue(p, "Type")], ["Profile", specValue(p, "Profile Size") ?? specValue(p, "Series Profile")], ["Glass", specValue(p, "Glass Thickness")]];
  return r.filter((x): x is [string, string] => !!x[1]);
}

export function related(p: Product): Product[] {
  const same = PRODUCTS.filter((q) => q.category === p.category && q.slug !== p.slug);
  if (same.length >= 3) return same.slice(0, 3);
  const k = PRODUCTS.indexOf(p);
  const rest = [...PRODUCTS.slice(k + 1), ...PRODUCTS.slice(0, k)].filter((q) => !same.includes(q));
  return [...same, ...rest.slice(0, 3 - same.length)];
}
