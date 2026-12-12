import type { MetadataRoute } from "next";
import { CATEGORIES, SITE } from "@/lib/content";
import { PRODUCTS } from "@/lib/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const urls = ["/", "/about/", "/products/", "/contact/", ...CATEGORIES.map((c) => `/collections/${c.slug}/`), ...PRODUCTS.map((p) => `/products/${p.slug}/`)];
  return urls.map((u) => ({ url: SITE.url + u }));
}
