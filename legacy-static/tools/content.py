# -*- coding: utf-8 -*-
"""Alveero — site-wide content that is NOT per-product.
Product content lives in data/products.json (one place). Images: see IMAGES below and
assets/img/products/README.md."""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

SITE = dict(
    name="Alveero",
    url="https://alveero1.vercel.app",          # change to the final domain before launch (canonical, sitemap)
    tagline="Framing the way you feel.",
    email="hello@alveero.example",              # PLACEHOLDER — real contact details to come from the client
    phone="+91 00000 00000",                    # PLACEHOLDER
    address="Address to confirm",               # PLACEHOLDER
    contact_is_placeholder=True,
)

CATEGORIES = [
    dict(slug="sliding-windows", name="Sliding Windows", short="Windows", num=1,
         intro="Eight sliding window systems, from the slim AERO (ALV-8) for small to medium openings to MIRA (ALV-29) for floor-to-ceiling glass up to 4500 mm tall. Compare every series side by side below.",
         line="Eight series · up to 4500 mm tall"),
    dict(slug="partitions", name="Partitions", short="Partitions", num=2,
         intro="Glass partition systems for offices, homes and commercial interiors: VANTA for fixed partitions and DOMA for office cabins with a door in the same system.",
         line="Fixed partitions · fixed + door"),
    dict(slug="sliding-folding", name="Sliding & Folding Systems", short="Sliding & Folding", num=3,
         intro="Sliding, telescopic and folding systems for windows, doors and wide openings: GLYDE, SLYDE, TELOS and FLEX.",
         line="Sliding · 3-shutter · telescopic · folding"),
    dict(slug="shower-cubicles", name="Shower Cubicles", short="Showers", num=4,
         intro="Shower cubicle systems with slim aluminium frames: AQUORA, a folding cubicle, and ARKA, a simple sleek enclosure.",
         line="Folding cubicle · shower cubicle"),
    dict(slug="railings", name="Railings", short="Railings", num=5, gallery=2,
         intro="Railing systems from Alveero. Product details, specifications and imagery for this range are being prepared — get in touch to talk about your project.",
         line="Details to follow"),
    dict(slug="doors", name="Doors", short="Doors", num=6, gallery=2,
         intro="Door systems from Alveero. Product details, specifications and imagery for this range are being prepared — get in touch to talk about your project.",
         line="Details to follow"),
]

GLASS_TYPES = [   # from the product information sheet; nothing added
    ("Toughened", "Listed for the sliding window series (ALV-1 to ALV-29)."),
    ("DGU", "Double-glazed unit. Listed for the sliding window series."),
    ("Laminated", "Listed across window, partition, sliding and shower systems; e.g. 8.52, 10.52 and 12.52 laminated."),
    ("Clear", "Clear glass is listed with partition, sliding, folding and shower systems."),
]
FINISHES = []   # [("Finish name", "#hex or image path")]  — finishes & colour options are [TBC]; empty = "on request" note

# Home page image slots. First candidate that exists on disk wins (bare name -> assets/img/<name>.<ext>).
# NOTE: assets/img/web/pin-*.jpg are Pinterest stand-ins (reference only, NOT licensed) — replace before launch.
def W(n): return "assets/img/web/pin-%s.jpg" % n
IMAGES = {
    "hero":            ["archdoor", W("18")],
    "about_a":         ["study", W("01")],
    "about_b":         ["kitchen", W("21")],
    "band":            ["darkshower", W("13")],
    "space_1":         ["study", W("20")],
    "space_2":         ["darkshower", W("03")],
    "space_3":         ["beige", W("09")],
    "space_4":         ["officedoor", W("22")],
    "space_5":         ["whitewc", W("14")],
    "space_6":         ["conference", W("25")],
    "why_a":           ["travertine", W("23")],
    "why_b":           ["darkshower", W("17")],
    "founder":         ["founder"],
    "cta_bg":          ["travertine", W("24")],
    "cta_inset":       ["beige", W("15")],
    # category cards: drop assets/img/categories/<slug>.jpg to replace the stand-in
    "cat_sliding-windows": ["assets/img/categories/sliding-windows", "kitchen", W("19")],
    "cat_partitions":      ["assets/img/categories/partitions", "conference", W("02")],
    "cat_sliding-folding": ["assets/img/categories/sliding-folding", "wardrobe", W("06")],
    "cat_shower-cubicles": ["assets/img/categories/shower-cubicles", "lilac", W("12")],
    "cat_railings":        ["assets/img/categories/railings"],
    "cat_doors":           ["assets/img/categories/doors"],
    "railings_1": ["assets/img/categories/railings-1"], "railings_2": ["assets/img/categories/railings-2"],
    "doors_1":    ["assets/img/categories/doors-1"],    "doors_2":    ["assets/img/categories/doors-2"],
}

def load_products():
    d = json.load(open(os.path.join(ROOT, "data", "products.json"), encoding="utf-8"))
    return d["products"]
