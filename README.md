# Alveero — website (Next.js)

Next.js App Router + TypeScript. The design lives in `src/app/globals.css`.
Content is data-driven: **no build script, no Python.**

## Run
```
npm install          # first time only
npm run dev          # http://localhost:3100  (dev, hot reload)
npm run build        # production build (static pages)
npm run start        # serve the production build on :3100
```
(Port 3100 is used on purpose so it never clashes with other projects on :3000/:3001. Change it in package.json.)

## Structure
```
data/products.json            all product content (tagline, description, caption, spec table, key features, image paths)
src/lib/content.ts            site info (contact placeholders), categories, glass types, finishes, home-page image slots
src/lib/products.ts           loads data/products.json + helpers (highlights, related)
src/lib/images.ts             finds image files in /public (server side, adds width/height)
src/components/Media.tsx      THE image + placeholder component (images are never cropped)
src/components/…              Nav, Footer, CtaBand, Crumbs, ProductCard, InquiryForm, FloatingActions (WhatsApp + Free Quote pop-up), GlassGuide, ClientEffects
src/app/page.tsx              /
src/app/products/page.tsx     /products
src/app/products/[slug]/      /products/<slug>   (16 pages, generateStaticParams)
src/app/collections/[slug]/   /collections/<slug> (6 pages)
src/app/about/page.tsx        /about
src/app/contact/page.tsx      /contact  (Free Quote · Showroom Visit · General Inquiry forms)
src/app/api/leads/route.ts    POST /api/leads -> Google Sheets webhook (see GOOGLE_SHEETS_SETUP.md)
src/lib/site-config.ts        contact details, WhatsApp, form dropdown options
src/app/not-found.tsx · sitemap.ts · robots.ts
next.config.ts                trailingSlash; URL redirects from old /windows.html /partitions.html /showers.html /slyde.html
public/                       fonts and images (drop files here — see below)
```

## Edit content
- Product text / specs: `data/products.json`. Site info, categories, glass types, finishes, contact placeholders: `src/lib/content.ts`.
- Contact details (phone / WhatsApp / email / showroom address) and form options: `src/lib/site-config.ts`.
- Leads: set `GOOGLE_SHEETS_WEBHOOK_URL` (see `GOOGLE_SHEETS_SETUP.md`).
- Final domain: `SITE.url` (canonical, sitemap, JSON-LD).

## Images — where to drop them
- Products: `public/img/products/<slug>.jpg` (main) and `<slug>-profile.jpg` (profile drawing). .jpg .jpeg .png .webp .avif. Image file names keep the previous brochure names (aero, aayam, … arka); each product's image paths are in `data/products.json` → `images`. Product URLs use the revised names (linea, forma, …) with permanent redirects from the old URLs in next.config.ts.
- Category cards: `public/img/categories/<category-slug>.jpg`; Railings / Doors full-page images: `railings-1.jpg`, `railings-2.jpg`, `doors-1.jpg`, `doors-2.jpg` (same folder).
- Home page photos: names in `src/lib/content.ts` (IMAGES), e.g. `public/img/archdoor.jpg`. Until then every slot shows an empty "Put image here" box (the old Pinterest stand-ins were removed).
- No placeholder? The `Media` component draws one automatically. Restart `npm run dev` (or rebuild) after adding files.

## Scroll
Native browser scroll only: no smooth-scroll library, no wheel handlers, no parallax, no pinned sections.

## Image drop filenames (put the file in `public/img/`, .jpg/.png/.webp; the "Put image here" box is replaced automatically)
- Home hero: `hero.jpg` (or `archdoor.jpg`) — full-bleed, cover
- Why Alveero: `why-1.jpg`, `why-2.jpg`, `why-3.jpg` (one per point 01 / 02 / 03)
- Selected spaces: `study`, `darkshower`, `beige`, `officedoor`, `whitewc`, `conference` (`.jpg`) — see `src/lib/content.ts`
- Category cards: `categories/<slug>.jpg`; product pages: `products/<slug>.jpg` and `<slug>-profile.jpg`
