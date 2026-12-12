import type { Metadata, Viewport } from "next";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ClientEffects from "@/components/ClientEffects";
import FloatingActions from "@/components/FloatingActions";
import { CATEGORIES, SITE } from "@/lib/content";
import { inCategory } from "@/lib/products";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: "Alveero — Architectural Aluminium Windows, Partitions & Shower Systems",
  description: "Alveero makes architectural aluminium systems: sliding windows, glass partitions, sliding and folding doors, shower cubicles, railings and doors. Framing the way you feel.",
  openGraph: { type: "website", siteName: "Alveero" },
  twitter: { card: "summary" },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#0b0b0b" };

// Products menu, generated from data/products.json
const MENU = CATEGORIES.map((c) => ({
  slug: c.slug, name: c.name, num: c.num,
  items: inCategory(c.slug).map((p) => ({ slug: p.slug, name: p.name, code: p.code })),
}));

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preload" href="/fonts/geist-latin.woff2" as="font" type="font/woff2" crossOrigin="" />
        {/* content stays visible without JS; this only enables the light fade-in */}
        <script dangerouslySetInnerHTML={{ __html: 'document.documentElement.className+=" js"' }} />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Nav groups={MENU} />
        {children}
        <Footer />
        <FloatingActions />
        <ClientEffects />
      </body>
    </html>
  );
}
