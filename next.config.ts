import type { NextConfig } from "next";

// Old static pages -> new routes (permanent redirects)
const old: Record<string, string> = {
  windows: "/collections/sliding-windows/",
  partitions: "/collections/partitions/",
  showers: "/collections/shower-cubicles/",
  slyde: "/products/slyde/",
};

const config: NextConfig = {
  devIndicators: false,
  trailingSlash: true, // keeps the same URLs as the static site (canonical / sitemap unchanged)
  async redirects() {
    return Object.entries(old).flatMap(([from, to]) => [
      { source: `/${from}.html`, destination: to, permanent: true },
    ]);
  },
};
export default config;
