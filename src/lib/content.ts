// Site-wide content that is NOT per-product. Product content lives in /data/products.json.

export const SITE = {
  name: "Alveero",
  url: "https://alveero1.vercel.app", // change to the final domain before launch (canonical, sitemap)
  tagline: "Framing the way you feel.",
  email: "hello@alveero.example", // PLACEHOLDER — real contact details to come from the client
  phone: "+91 00000 00000", // PLACEHOLDER
  address: "Address to confirm", // PLACEHOLDER
  contactIsPlaceholder: true,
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
    intro: "Eight sliding window systems, from the slim AERO (ALV-8) for small to medium openings to MIRA (ALV-29) for floor-to-ceiling glass up to 4500 mm tall. Compare every series side by side below.",
    line: "Eight series · up to 4500 mm tall" },
  { slug: "partitions", name: "Partitions", short: "Partitions", num: 2,
    intro: "Glass partition systems for offices, homes and commercial interiors: VANTA for fixed partitions and DOMA for office cabins with a door in the same system.",
    line: "Fixed partitions · fixed + door" },
  { slug: "sliding-folding", name: "Sliding & Folding Systems", short: "Sliding & Folding", num: 3,
    intro: "Sliding, telescopic and folding systems for windows, doors and wide openings: GLYDE, SLYDE, TELOS and FLEX.",
    line: "Sliding · 3-shutter · telescopic · folding" },
  { slug: "shower-cubicles", name: "Shower Cubicles", short: "Showers", num: 4,
    intro: "Shower cubicle systems with slim aluminium frames: AQUORA, a folding cubicle, and ARKA, a simple sleek enclosure.",
    line: "Folding cubicle · shower cubicle" },
  { slug: "railings", name: "Railings", short: "Railings", num: 5, gallery: 2,
    intro: "Railing systems from Alveero. Product details, specifications and imagery for this range are being prepared — get in touch to talk about your project.",
    line: "Details to follow" },
  { slug: "doors", name: "Doors", short: "Doors", num: 6, gallery: 2,
    intro: "Door systems from Alveero. Product details, specifications and imagery for this range are being prepared — get in touch to talk about your project.",
    line: "Details to follow" },
];

export const GLASS_TYPES: [string, string][] = [
  ["Toughened", "Listed for the sliding window series (ALV-1 to ALV-29)."],
  ["DGU", "Double-glazed unit. Listed for the sliding window series."],
  ["Laminated", "Listed across window, partition, sliding and shower systems; e.g. 8.52, 10.52 and 12.52 laminated."],
  ["Clear", "Clear glass is listed with partition, sliding, folding and shower systems."],
];
export const FINISHES: [string, string][] = []; // [name, "#hex"] — finishes & colour options are [TBC]; empty = "on request" note

// Image slots. Paths are relative to /public. First candidate that exists on disk wins
// (bare name -> public/img/<name>.<ext>).
export const IMAGES: Record<string, string[]> = {
  hero: ["archdoor", "hero"],
  about_a: ["study"],
  about_b: ["kitchen"],
  space_1: ["study"],
  space_2: ["darkshower"],
  space_3: ["beige"],
  space_4: ["officedoor"],
  space_5: ["whitewc"],
  space_6: ["conference"],
  why_1: ["why-1", "travertine"],
  why_2: ["why-2", "darkshower"],
  why_3: ["why-3"],
  // category cards: drop public/img/categories/<slug>.jpg to replace the empty "Put image here" box
  "cat_sliding-windows": ["img/categories/sliding-windows", "kitchen"],
  cat_partitions: ["img/categories/partitions", "conference"],
  "cat_sliding-folding": ["img/categories/sliding-folding", "wardrobe"],
  "cat_shower-cubicles": ["img/categories/shower-cubicles", "lilac"],
  cat_railings: ["img/categories/railings"],
  cat_doors: ["img/categories/doors"],
  railings_1: ["img/categories/railings-1"], railings_2: ["img/categories/railings-2"],
  doors_1: ["img/categories/doors-1"], doors_2: ["img/categories/doors-2"],
};
