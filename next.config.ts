import type { NextConfig } from "next";
import data from "./data/products.json";

// Old static pages -> new routes (permanent redirects)
const old: Record<string, string> = {
  windows: "/collections/sliding-windows/",
  partitions: "/collections/partitions/",
  showers: "/collections/shower-cubicles/",
  slyde: "/products/prism/",
};

// Product names revised (Dec 2026): old product URLs -> new product URLs, e.g. /products/aero/ -> /products/linea/
const renamed = (data.products as { slug: string; previousName?: string }[])
  .filter((p) => p.previousName && p.previousName.toLowerCase() !== p.slug)
  .map((p) => ({ source: `/products/${p.previousName!.toLowerCase()}`, destination: `/products/${p.slug}/`, permanent: true }));

const config: NextConfig = {
  devIndicators: false,
  trailingSlash: true, // keeps the same URLs as the static site (canonical / sitemap unchanged)
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [480, 640, 828, 1080, 1280, 1600, 1920, 2200],
    imageSizes: [64, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  async redirects() {
    return [
      ...Object.entries(old).map(([from, to]) => ({ source: `/${from}.html`, destination: to, permanent: true })),
      ...renamed,
    ];
  },
};
export default config;
