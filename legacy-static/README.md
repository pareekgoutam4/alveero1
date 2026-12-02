# Alveero — website (static)

Plain HTML/CSS/JS, no framework. Pages are generated from data by a small Python script, so every product page stays consistent.

## Run locally
```
cd alveero-website
python -m http.server 8765        # then open http://localhost:8765/
```
(Use a server rather than double-clicking index.html: pages use clean folder URLs like /products/aero/.)

## Routes
- `/` home · `/products/` all products · `/products/<slug>/` one landing page per product (16)
- `/collections/<category>/` sliding-windows, partitions, sliding-folding, shower-cubicles, railings, doors
- `/contact/` enquiry form (opens an email draft) · `/404.html` · `sitemap.xml` · `robots.txt`
- Old pages (windows.html, partitions.html, showers.html, slyde.html) redirect to the new ones (stubs + vercel.json).

## Edit content
- Products (tagline, description, caption, spec table, key features): `data/products.json`
- Categories, glass types, finishes, contact placeholders, home image slots: `tools/content.py`
- Rebuild after editing: `python tools/build.py`  (needs Python 3.8+; Pillow optional)
- The generated .html files are committed output — if you only change CSS/JS no rebuild is needed.

## Images (placeholders until supplied)
Drop files into `assets/img/products/` named `<slug>.jpg` (main) and `<slug>-profile.jpg` (profile drawing), see `assets/img/products/README.md`.
Category cards / Railings / Doors: `assets/img/categories/`. Rebuild, and the placeholder is replaced. Images are shown whole (never cropped).
Home-page photos currently use Pinterest stand-ins (`assets/img/web/`, NOT licensed — see CREDITS.md); they are replaced automatically when Alveero's own photos are added (names in `tools/content.py`, `tools/add-photos.sh`).

## Scroll
Native browser scroll only. The earlier smooth-scroll script (wheel hijack), parallax, preloader and word-split animations were removed (`js/main.js` is ~60 lines: mobile menu, light fade-in, enquiry form).

## Placeholders / to confirm
Logo (text wordmark), contact details, QR code, finishes & colours, warranty/certification, product and profile images, hardware details, railings & doors content. Nothing marked [TBC] in the product sheet is stated as fact.
