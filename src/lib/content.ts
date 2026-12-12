// Site-wide content that is NOT per-product. Product content lives in /data/products.json.
import { CONTACT } from "./site-config";

export const SITE = {
  name: "Alveero",
  url: "https://alveero1.vercel.app", // change to the final domain before launch (canonical, sitemap)
  tagline: "Framing the way you feel.",
  email: CONTACT.email,
  phone: CONTACT.phoneDisplay,
  address: CONTACT.address,
};

export type Category = {
  slug: string;
  name: string;
  short: string;
  num: number;
  intro: string;
  line: string;
  gallery?: number;
};

export const CATEGORIES: Category[] = [
  { slug: "sliding-windows", name: "Sliding Windows", short: "Windows", num: 1,
    intro: "Eight sliding window systems, from the compact LINEA (ALV-8) for small to medium openings to ATRIUM (ALV-29) for floor-to-ceiling glass up to 4500 mm tall. Compare every series side by side below.",
    line: "Eight series · up to 4500 mm tall" },
  { slug: "partitions", name: "Partitions", short: "Partitions", num: 2,
    intro: "Glass partition systems for offices, homes and commercial interiors: GRID for fixed partitions and FRAME for office cabins with a door in the same system.",
    line: "Fixed partitions · fixed + door" },
  { slug: "sliding-folding", name: "Sliding & Folding Systems", short: "Sliding & Folding", num: 3,
    intro: "Sliding, telescopic and folding systems for windows, doors and wide openings: SLIDE, PRISM, EXTENT and FOLD.",
    line: "Sliding · 3-shutter · telescopic · folding" },
  { slug: "shower-cubicles", name: "Shower Cubicles", short: "Showers", num: 4,
    intro: "Shower cubicle systems with slim aluminium frames: PIVOT, a folding cubicle, and CLEAR, a simple sleek enclosure.",
    line: "Folding cubicle · shower cubicle" },
  { slug: "railings", name: "Railings", short: "Railings", num: 5, gallery: 2,
    intro: "Railing systems from Alveero. Product details, specifications and imagery for this range are being prepared — get in touch to talk about your project.",
    line: "Details to follow" },
  { slug: "doors", name: "Doors", short: "Doors", num: 6, gallery: 2,
    intro: "Door systems from Alveero. Product details, specifications and imagery for this range are being prepared — get in touch to talk about your project.",
    line: "Details to follow" },
];

export const FINISHES: [string, string][] = []; // [name, "#hex"] — finishes & colour options are [TBC]; empty = "on request" note

// Image slots. Paths are relative to /public. First candidate that exists on disk wins
// (bare name -> public/img/<name>.<ext>).
export const IMAGES: Record<string, string[]> = {
  hero: ["archdoor", "hero"],
  about_a: ["why-3"],
  about_b: ["study"],
  "cat_sliding-windows": ["space-3", "img/categories/sliding-windows"],
  cat_partitions: ["img/categories/partitions", "conference"],
  "cat_sliding-folding": ["img/categories/sliding-folding", "wardrobe"],
  "cat_shower-cubicles": ["space-2", "img/categories/shower-cubicles"],
  cat_railings: ["img/categories/railings"],
  cat_doors: ["img/categories/doors"],
  space_1: ["space-6"],
  space_2: ["img/categories/sliding-windows"],
  space_3: ["space-4"],
  space_4: ["space-5"],
  space_5: ["kitchen"],
  space_6: ["why-1"],
  why_1: ["img/categories/shower-cubicles"],
  why_2: ["why-2"],
  why_3: ["space-1"],
  railings_1: ["img/categories/railings-1"], railings_2: ["img/categories/railings-2"],
  doors_1: ["img/categories/doors-1"], doors_2: ["img/categories/doors-2"],
};
