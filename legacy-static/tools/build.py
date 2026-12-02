# -*- coding: utf-8 -*-
"""Alveero static site generator.   Run:  python tools/build.py   (from anywhere)
Writes: index.html, products/, products/<slug>/, collections/<category>/, contact/, 404.html,
sitemap.xml, robots.txt, and small redirect stubs for the old *.html pages.
Content: data/products.json + tools/content.py.  No dependencies (Pillow optional: adds image width/height)."""
import os, json, html, glob, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from content import SITE, CATEGORIES, GLASS_TYPES, FINISHES, IMAGES, ROOT, load_products
try:
    from PIL import Image as _PIL
except Exception:
    _PIL = None

E = html.escape
OUT = ROOT
PRODUCTS = load_products()
CAT = {c["slug"]: c for c in CATEGORIES}
BYSLUG = {p["slug"]: p for p in PRODUCTS}
ARR = '<svg class="arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M4 12L12 4M5.5 4H12v6.5"/></svg>'
BACK = '<svg class="arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M10 3L5 8l5 5"/></svg>'
EXTS = (".jpg", ".jpeg", ".png", ".webp", ".avif")

# ---------------------------------------------------------------- images
def find_image(cands):
    """cands: list of 'assets/..' paths (with/without ext) or bare names -> first existing file (relative to site root)."""
    for c in ([cands] if isinstance(cands, str) else cands):
        bases = [c] if ("/" in c or "." in c) else ["assets/img/" + c]
        for b in bases:
            stem, ext = os.path.splitext(b)
            tries = [b] if ext.lower() in EXTS else []
            tries += [stem + e for e in EXTS] if ext.lower() in EXTS or not ext else [b + e for e in EXTS]
            for t in tries:
                if os.path.isfile(os.path.join(OUT, t)):
                    return t
    return None

def dims(path):
    if _PIL:
        try:
            with _PIL.open(os.path.join(OUT, path)) as im:
                return im.size
        except Exception:
            pass
    return None

def media(cands, alt, root, cls="", tone="", frame="", label="", fit="natural", eager=False):
    """The one image/placeholder component.
    fit='natural'  -> image shown whole at its own proportions (no crop, no letterbox)
    fit='contain'  -> fixed-ratio box (set by CSS class), image shown whole inside it (never cropped)"""
    f = find_image(cands)
    a = (f' data-tone="{tone}"' if tone else "") + (f' data-frame="{frame}"' if frame else "")
    if f:
        d = dims(f); wh = f' width="{d[0]}" height="{d[1]}"' if d else ""
        ld = ' fetchpriority="high"' if eager else ' loading="lazy" decoding="async"'
        return f'<div class="media has-img {"fit-contain " if fit=="contain" else ""}{cls}"{a}><img src="{root}{f}" alt="{E(alt)}"{wh}{ld}></div>'
    lab = label or alt
    return (f'<div class="media ph {cls}"{a} role="img" aria-label="{E(alt)} — image to be supplied">'
            f'<span class="slot">Image · {E(lab)}</span></div>')

def slot(key, alt, root, **kw):
    return media(IMAGES[key], alt, root, label=kw.pop("label", key.replace("_", " ")), **kw)

# ---------------------------------------------------------------- shared chrome
def head(title, desc, root, path, extra="", og_type="website", base404=False):
    url = SITE["url"].rstrip("/") + path
    base = '<script>if(location.protocol!=="file:")document.write(\'<base href="/">\')</script>' if base404 else ""
    css = ('<script>document.write(\'<link rel="stylesheet" href="\'+(location.protocol==="file:"?"":"/")+\'css/style.css">\')</script>' if base404
           else f'<link rel="stylesheet" href="{root}css/style.css">')
    return f'''<!doctype html><html lang="en"><head><meta charset="utf-8">{base}<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{E(title)}</title><meta name="description" content="{E(desc)}">
<link rel="canonical" href="{url}"><meta name="theme-color" content="#0e0c0b">
<meta property="og:type" content="{og_type}"><meta property="og:site_name" content="Alveero"><meta property="og:title" content="{E(title)}"><meta property="og:description" content="{E(desc)}"><meta property="og:url" content="{url}">
<meta name="twitter:card" content="summary">
<script>if(location.protocol!=="file:"){{var l=document.createElement("link");l.rel="preload";l.as="font";l.type="font/woff2";l.crossOrigin="";l.href="{root}assets/fonts/geist-latin.woff2";document.head.appendChild(l)}}</script>
{css}{extra}
<script>document.documentElement.className+=" js"</script></head><body>
<a class="skip" href="#main">Skip to content</a>'''

def nav(root):
    return f'''<nav class="nav" aria-label="Main"><a class="brand" href="{root or "./"}">ALVEERO</a>
<div class="links" id="menu"><a href="{root}products/">Products</a><a href="{root}index.html#spaces">Spaces</a><a href="{root}index.html#why">Why Alveero</a><a href="{root}contact/">Contact</a></div>
<a class="nav-cta" href="{root}contact/">Enquire</a><button class="burger" type="button" aria-label="Menu" aria-expanded="false" aria-controls="menu"><i></i></button></nav>'''

def footer(root, is404=False):
    js = ('<script>document.write(\'<script src="\'+(location.protocol==="file:"?"":"/")+\'js/main.js" defer><\\/script>\')</script>' if is404
          else f'<script src="{root}js/main.js" defer></script>')
    cats = "".join(f'<li><a href="{root}collections/{c["slug"]}/">{E(c["name"])}</a></li>' for c in CATEGORIES)
    ph = ' <span class="ph-note">placeholder</span>' if SITE["contact_is_placeholder"] else ""
    return f'''<footer><div class="wrap"><div class="ft">
<div><div class="wm">ALVEERO</div><p class="note">Architectural aluminium systems. {E(SITE["tagline"])}</p><p class="note" style="margin-top:8px">Wordmark is a placeholder until the final logo arrives.</p></div>
<div><h4>Products</h4><ul>{cats}<li><a href="{root}products/">All products</a></li></ul></div>
<div><h4>Explore</h4><ul><li><a href="{root}index.html#about">About</a></li><li><a href="{root}index.html#spaces">Selected spaces</a></li><li><a href="{root}index.html#finishes">Glass &amp; finishes</a></li><li><a href="{root}index.html#why">Why Alveero</a></li><li><a href="{root}index.html#founder">Founder</a></li></ul></div>
<div><h4>Contact{ph}</h4><ul><li><a href="tel:{E(SITE["phone"].replace(" ",""))}">{E(SITE["phone"])}</a></li><li><a href="mailto:{E(SITE["email"])}">{E(SITE["email"])}</a></li><li>{E(SITE["address"])}</li><li><a href="{root}contact/">Enquiry form</a></li></ul></div>
</div><div class="legal"><span>© 2026 Alveero. All rights reserved.</span><span>Specifications as supplied · finishes and sizes on request</span></div></div></footer>
{js}</body></html>'''

def cta_band(root, title="Planning a space?", sub="Let’s frame it together.", href=None, label="Talk to us"):
    href = href or f"{root}contact/"
    return f'''<section class="cta-band"><div class="wrap in"><h2 class="h2">{E(title)} <span>{E(sub)}</span></h2>
<a class="btn inv" href="{href}"><span class="pill">{E(label)}</span><span class="circ">{ARR}</span></a></div></section>'''

def crumbs(root, items):
    out = f'<a href="{root or "./"}">Home</a>'
    for name, href in items:
        out += ' <span aria-hidden="true">/</span> ' + (f'<a href="{href}">{E(name)}</a>' if href else f'<span aria-current="page">{E(name)}</span>')
    return f'<nav class="crumbs wrap" aria-label="Breadcrumb">{out}</nav>'

import re
_HREF = re.compile(r'href="([^"]*)"')
def fix_links(h):
    """Make every internal link an explicit file path (…/index.html) so the site works from file:// as well as on a server.
    Server URLs stay clean (cleanUrls / trailingSlash in vercel.json; canonical + sitemap use the folder URLs)."""
    def f(m):
        u = m.group(1)
        if re.match(r'^([a-z][a-z0-9+.-]*:|//|/|#)', u, re.I): return m.group(0)
        path, q, frag = re.match(r'^([^?#]*)(\?[^#]*)?(#.*)?$', u).groups()
        q, frag = q or "", frag or ""
        if path == "./" : path = "index.html"
        elif path == "" and not q and not frag: return m.group(0)
        elif path == "" or path.endswith("/"): path += "index.html"
        return 'href="%s%s%s"' % (path, q, frag)
    return _HREF.sub(f, h)

def write(rel, content):
    if rel.endswith(".html"): content = fix_links(content)
    p = os.path.join(OUT, rel)
    os.makedirs(os.path.dirname(p) or OUT, exist_ok=True)
    with open(p, "w", encoding="utf-8", newline="\n") as f:
        f.write(content)

def jsonld(obj): return '<script type="application/ld+json">' + json.dumps(obj, ensure_ascii=False) + "</script>"

# ---------------------------------------------------------------- product helpers
def spec_value(p, key):
    for k, v in p["spec"]:
        if k == key: return v
    return None

def highlights(p):
    if p["category"] == "sliding-windows":
        r = [("Max height", spec_value(p, "Maximum Height")), ("Glass", spec_value(p, "Glass Thickness")), ("Tracks", "2 or 3")]
    else:
        prof = spec_value(p, "Profile Size") or (spec_value(p, "Series Profile"))
        r = [("Type", spec_value(p, "Type")), ("Profile", prof), ("Glass", spec_value(p, "Glass Thickness"))]
    return [(k, v) for k, v in r if v]

def pcard(p, root):
    cat = CAT[p["category"]]
    chips = "".join(f'<span class="chip">{E(k)} {E(v)}</span>' for k, v in highlights(p)[:2])
    code = f'<span class="code">{E(p["code"])}</span>' if p.get("code") else ""
    return f'''<a class="pcard rv" href="{root}products/{p["slug"]}/">{media(p["images"]["main"], p["name"]+" "+p["caption"], root, cls="pc-media", tone="stone", frame="grid", label=p["name"], fit="contain")}
<div class="pc-body"><div class="pc-top"><h3>{E(p["name"])}</h3>{code}</div><p>{E(p["tagline"])}</p><div class="pc-chips">{chips}</div></div>
<span class="ring" aria-hidden="true">{ARR}</span></a>'''

def prod_grid(items, root, cls=""):
    return f'<div class="pgrid {cls}">' + "".join(pcard(p, root) for p in items) + "</div>"

# ================================================================ HOME
def build_home():
    r = ""
    n_sys = len(PRODUCTS)
    hero_f = find_image(IMAGES["hero"])
    if hero_f:
        d = dims(hero_f); wh = f' width="{d[0]}" height="{d[1]}"' if d else ""
        hero_media = (f'<div class="media has-img hero-media" data-tone="dark"><img class="bgblur" src="{hero_f}" alt="" aria-hidden="true"{wh}>'
                      f'<img class="fg" src="{hero_f}" alt="Interior with an Alveero aluminium and glass system"{wh} fetchpriority="high"></div>')
    else:
        hero_media = '<div class="media ph hero-media" data-tone="dark" data-frame="arch" role="img" aria-label="Hero image to be supplied"><span class="slot">Image · hero</span></div>'
    cards = ""
    for i, c in enumerate(CATEGORIES):
        cards += f'''<a class="card rv" href="collections/{c["slug"]}/">{slot("cat_"+c["slug"], c["name"], r, cls="c-media", tone=["stone","lilac","","green","stone","dark"][i], frame=["grid","grid","three","arch","grid","arch"][i], label=c["name"], fit="contain")}
<div class="cap"><div><h3 class="t">{E(c["name"])}</h3><div class="d">{E(c["line"])}</div></div><span class="ring" aria-hidden="true">{ARR}</span></div></a>'''
    contents = ""
    for c in CATEGORIES:
        items = [p for p in PRODUCTS if p["category"] == c["slug"]]
        li = "".join(f'<li><a href="products/{p["slug"]}/"><span>{E(p["name"])}</span><em>{E(p["code"] or spec_value(p,"Type") or "")}</em></a></li>' for p in items)
        if not li: li = '<li class="soon">Details to follow</li>'
        contents += f'<div class="ct"><h3><a href="collections/{c["slug"]}/"><span>{c["num"]:02d}</span>{E(c["name"])}</a></h3><ul>{li}</ul></div>'
    spaces = "".join(f'<div class="sp s{i} rv">{slot("space_%d"%i, "Selected space %d"%i, r, tone=t, frame=f, label="Selected space %02d"%i)}<div class="cap"><span>Selected space {i:02d}</span><span>Details to follow</span></div></div>'
                     for i, t, f in [(1,"stone","grid"),(2,"dark","arch"),(3,"lilac",""),(4,"","three"),(5,"green","arch"),(6,"stone","grid")])
    glass = "".join(f'<li><b>{E(n)}</b><span>{E(d)}</span></li>' for n, d in GLASS_TYPES)
    if FINISHES:
        fin = '<ul class="swatches">' + "".join(f'<li><i style="background:{E(v)}"></i>{E(n)}</li>' for n, v in FINISHES) + "</ul>"
    else:
        fin = '<p class="muted">Finishes and colour options are shared on request — tell us what you have in mind and we will confirm what is available for your system.</p>'
    org = jsonld({"@context": "https://schema.org", "@type": "Organization", "name": "Alveero", "url": SITE["url"],
                  "description": "Architectural aluminium windows, partitions, sliding and folding systems, shower cubicles, railings and doors."})
    pg = head("Alveero — Architectural Aluminium Windows, Partitions & Shower Systems",
              "Alveero makes architectural aluminium systems: sliding windows, glass partitions, sliding and folding doors, shower cubicles, railings and doors. Framing the way you feel.",
              r, "/", org) + nav(r) + f'''
<main id="main">
<section class="hero" id="top">{hero_media}
<div class="inner"><h1 class="wordmark">ALVEERO</h1><p class="tag">{E(SITE["tagline"])}</p><p class="sub">Architectural aluminium systems — windows, partitions, sliding &amp; folding systems, shower cubicles, railings and doors.</p>
<a class="btn inv hero-btn" href="products/"><span class="pill">Explore products</span><span class="circ">{ARR}</span></a></div>
<div class="meta"><a class="scroll" href="#about"><span class="oval" aria-hidden="true"></span><span>Scroll down</span></a><span class="r">Windows · Partitions · Sliding &amp; Folding · Showers</span></div></section>

<section class="manifesto wrap" id="about">
<div class="kicker rv">(About)</div>
<div class="mf-top" style="margin-top:28px"><div class="mf-title"><h2 class="display">Every space</h2><span class="trail rv d1">has a story. <em>Every frame shapes it.</em></span></div>
<div class="mf-copy rv d2"><p>Some spaces make you pause. The way sunlight finds its way in, the way a view becomes part of your home, the way every detail comes together to create a feeling.</p>
<p>At Alveero, we believe that the beauty of a space lies not only in what we see, but in how it makes us feel.</p>
<a class="btn" href="#collections"><span class="pill">Explore collections</span><span class="circ">{ARR}</span></a></div></div>
<div class="mf-imgs"><div class="rv">{slot("about_a","Glass partition",r,cls="a",tone="stone",label="about A")}</div><div class="rv d1">{slot("about_b","Interior with aluminium system",r,cls="b",frame="grid",label="about B")}</div></div>
<div class="quote-row"><div class="rv"><div class="n">(01)</div><p>Inspired by modern architecture and the art of thoughtful design.</p></div>
<div class="rv d1"><div class="n">(02)</div><p>A window is more than a frame. A partition is more than a boundary.</p></div>
<div class="rv d2"><div class="n">(03)</div><p>They shape perspectives, connect spaces, and create room for life to unfold.</p></div></div>
</section>

<section class="sec wrap" id="collections">
<div class="sec-head"><div><div class="kicker rv">(Collections)</div><h2 class="h2 rv">Six collections,<br>one quiet language.</h2></div><p class="side rv">Aluminium systems that blend elegance with everyday function — bringing light, openness and character into the spaces we live in.</p></div>
<div class="coll">{cards}</div></section>

<section class="band" id="range"><div class="wrap">
<div class="top"><div><div class="kicker light rv">(The range)</div><h2 class="h2 band-h rv d1">{n_sys} systems,<br>each with its own page.</h2></div><p class="rv d2">Windows, partitions, sliding and folding systems and shower cubicles — each with a specification table and key features. Railings and doors follow.</p></div>
<div class="contents">{contents}</div></div></section>

<section class="sec wrap" id="spaces">
<div class="sec-head"><div><div class="kicker rv">(Selected spaces)</div><h2 class="h2 rv">Light finds<br>its way in.</h2></div><p class="side rv">A glimpse of spaces shaped with slim aluminium frames and glass. Project details to follow.</p></div>
<div class="spaces">{spaces}</div></section>

<section class="sec wrap" id="finishes">
<div class="sec-head"><div><div class="kicker rv">(Glass &amp; finishes)</div><h2 class="h2 rv">Choose the glass,<br>then the finish.</h2></div><p class="side rv">Glass types as listed in our product information. Thickness ranges are on every product page.</p></div>
<div class="gf"><div class="tile rv"><h3 class="h3">Glass types</h3><ul class="glass-list">{glass}</ul></div>
<div class="tile rv d1" style="background:var(--soft2)"><h3 class="h3">Finishes &amp; colours</h3>{fin}<a class="btn" href="contact/"><span class="pill">Ask about finishes</span><span class="circ">{ARR}</span></a></div></div></section>

<section class="sec wrap" id="why">
<div class="sec-head"><div><div class="kicker rv">(Why Alveero)</div><h2 class="h2 rv">More than<br>a frame.</h2></div></div>
<div class="why">
<div class="tile rv"><div class="row"><h3 class="h3">Slim by design</h3><span class="num">01</span></div><p>Profiles that step back, so the glass, the light and the view take the lead in every room.</p></div>
<div class="rv d1">{slot("why_a","Slim aluminium frame detail",r,cls="hide-m",tone="stone",frame="grid",label="why A",fit="contain")}</div>
<div class="rv">{slot("why_b","Shower enclosure",r,cls="hide-m",tone="dark",frame="arch",label="why B",fit="contain")}</div>
<div class="why-col"><div class="tile rv d1"><div class="row"><h3 class="h3">One considered range</h3><span class="num">02</span></div><p>Windows, partitions, sliding systems and shower cubicles that share one design language from room to room.</p></div>
<div class="tile rv d2" style="background:var(--soft2)"><div class="row"><h3 class="h3">Made for how it feels</h3><span class="num">03</span></div><p>Every system is chosen for how a space feels to live in — open, calm and full of light — not only how it looks.</p></div></div>
</div></section>

<section class="sec wrap" id="founder">
<div class="founder"><div class="rv">{slot("founder","Sreyansh Jain",r,cls="fp",tone="stone",frame="portrait",label="founder portrait")}</div>
<div><div class="kicker rv">(Founder)</div><h2 class="name rv">Sreyansh Jain</h2>
<div class="role rv"><span class="chip c">Founder, Alveero</span><span class="chip">Founder &amp; CMD, WoodGuru</span><span class="chip">Surat</span></div>
<p class="rv d1">Alveero is founded by Sreyansh Jain, Founder and CMD of WoodGuru in Surat. His journey with WoodGuru began in 2016; Alveero carries that experience into architectural aluminium systems.</p>
<div class="facts rv d2"><div><b>2016</b><span>WoodGuru founded</span></div><div><b>Surat</b><span>Gujarat, India</span></div><div><b>Alveero</b><span>Aluminium systems</span></div></div></div></div>
</section>
</main>
''' + cta_band(r) + footer(r)
    write("index.html", pg)

# ================================================================ PRODUCT PAGES
def build_product(i, p):
    r = "../../"
    cat = CAT[p["category"]]
    n = len(PRODUCTS)
    code = f' ({p["code"]})' if p.get("code") else ""
    title = f'{p["name"]}{code} — {cat["name"]} | Alveero'
    desc = f'{p["name"]}{code}: {p["tagline"]} {p["description"]}'
    desc = desc if len(desc) <= 300 else desc[:297].rsplit(" ", 1)[0] + "…"
    rows = "".join(f'<tr><th scope="row">{E(k)}</th><td>{E(v)}</td></tr>' for k, v in p["spec"])
    feats = "".join(f"<li>{E(f)}</li>" for f in p["features"])
    glance = "".join(f'<div><b>{E(v)}</b><span>{E(k)}</span></div>' for k, v in highlights(p))
    same = [q for q in PRODUCTS if q["category"] == p["category"] and q["slug"] != p["slug"]]
    k = PRODUCTS.index(p)
    rel = same[:3] if len(same) >= 3 else same + [q for q in PRODUCTS[k+1:] + PRODUCTS[:k] if q not in same][:3 - len(same)]
    prv, nxt = PRODUCTS[(k - 1) % n], PRODUCTS[(k + 1) % n]
    ld = jsonld({"@context": "https://schema.org", "@type": "Product", "name": p["name"], "description": p["description"],
                 "brand": {"@type": "Brand", "name": "Alveero"}, "category": cat["name"], **({"model": p["code"]} if p.get("code") else {}),
                 "url": f'{SITE["url"]}/products/{p["slug"]}/',
                 "additionalProperty": [{"@type": "PropertyValue", "name": a, "value": b} for a, b in p["spec"]]})
    bc = jsonld({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": 1, "name": "Home", "item": SITE["url"] + "/"},
        {"@type": "ListItem", "position": 2, "name": "Products", "item": SITE["url"] + "/products/"},
        {"@type": "ListItem", "position": 3, "name": cat["name"], "item": f'{SITE["url"]}/collections/{cat["slug"]}/'},
        {"@type": "ListItem", "position": 4, "name": p["name"]}]})
    code_chip = f'<span class="chip c">{E(p["code"])}</span>' if p.get("code") else ""
    pg = head(title, desc, r, f'/products/{p["slug"]}/', ld + bc, "product") + nav(r) + f'''
<main id="main">
{crumbs(r, [("Products", r+"products/"), (cat["name"], f'{r}collections/{cat["slug"]}/'), (p["name"], None)])}
<section class="wrap pp-head"><div><div class="kicker">(Product {i+1:02d} / {n:02d})</div><h1 class="display pp-name">{E(p["name"])}</h1><p class="pp-tag">{E(p["tagline"])}</p></div>
<div class="pp-meta">{code_chip}<span class="chip">{E(cat["name"])}</span><a class="btn" href="{r}contact/?product={p["slug"]}"><span class="pill">Enquire about {E(p["name"])}</span><span class="circ">{ARR}</span></a></div></section>
<section class="wrap"><figure class="pp-fig">{media(p["images"]["main"], p["name"]+" — "+p["caption"], r, cls="pp-media", tone="stone", frame="grid", label=p["name"]+" · main image", fit="contain", eager=True)}
<figcaption>{E(p["caption"])}</figcaption></figure>
<div class="glance">{glance}</div></section>
<section class="wrap pp-body">
<div class="pp-copy"><div class="kicker">(Overview)</div><p class="pp-desc">{E(p["description"])}</p><h2 class="h3">Key features</h2><ul class="feat">{feats}</ul></div>
<div class="pp-spec"><h2 class="h3">Technical specification</h2><table class="spec-t"><caption class="sr">{E(p["name"])} specification</caption><thead><tr><th scope="col">Specification</th><th scope="col">Value</th></tr></thead><tbody>{rows}</tbody></table>
<p class="note">Finishes, colours and custom sizes: please enquire — we will confirm what is available for this system.</p></div></section>
<section class="wrap pp-profile"><div class="kicker">(Profile)</div>{media(p["images"]["profile"], p["name"]+" profile section drawing", r, cls="prof-media", tone="stone", frame="none", label=p["name"]+" · profile drawing", fit="contain")}</section>
{cta_band(r, "Interested in "+p["name"]+"?", "Tell us about your opening.", f'{r}contact/?product={p["slug"]}', "Send an enquiry")}
<section class="sec wrap related"><div class="sec-head"><div><div class="kicker">(Related products)</div><h2 class="h2">You may also<br>like.</h2></div><a class="btn" href="{r}collections/{cat["slug"]}/"><span class="pill">All {E(cat["name"])}</span><span class="circ">{ARR}</span></a></div>{prod_grid(rel, r)}</section>
<nav class="wrap pn" aria-label="Product navigation"><a href="{r}products/{prv["slug"]}/"><span>{BACK} Previous</span><b>{E(prv["name"])}</b></a><a class="r" href="{r}products/{nxt["slug"]}/"><span>Next {ARR}</span><b>{E(nxt["name"])}</b></a></nav>
</main>''' + footer(r)
    write(f'products/{p["slug"]}/index.html', pg)

# ================================================================ CATEGORY PAGES
def build_category(i, c):
    r = "../../"
    items = [p for p in PRODUCTS if p["category"] == c["slug"]]
    nxt = CATEGORIES[(i + 1) % len(CATEGORIES)]
    body = ""
    if items:
        body += prod_grid(items, r)
    if c["slug"] == "sliding-windows":
        mx = max(int(spec_value(p, "Maximum Height").split()[0]) for p in items)
        cols = [("Series", None), ("2-track", "2 Track Width"), ("3-track", "3 Track Width"), ("Track bottom", "Track Bottom Height"), ("Interlock", "Interlock Size"), ("Max height", "Maximum Height"), ("Glass", "Glass Thickness"), ("Glass type", "Glass Type")]
        th = "".join(f'<th scope="col">{a}</th>' for a, _ in cols)
        tr = "".join(f'<tr><th scope="row"><a href="{r}products/{p["slug"]}/"><b>{E(p["name"])}</b> <span class="code">{E(p["code"])}</span></a></th>' + "".join(f'<td>{E(spec_value(p,k))}</td>' for _, k in cols[1:]) + "</tr>" for p in items)
        bars = "".join(f'<div class="bar"><span>{E(p["name"])}</span><div class="track"><div class="fill" style="width:{int(spec_value(p,"Maximum Height").split()[0])/mx*100:.1f}%"></div></div><span class="v">{spec_value(p,"Maximum Height")}</span></div>'
                       for p in sorted(items, key=lambda p: int(spec_value(p, "Maximum Height").split()[0])))
        body += f'''<div class="cmp"><div class="kicker">(Compare)</div><h2 class="h2">Series at a glance.</h2><div class="table-wrap" tabindex="0" role="region" aria-label="Sliding window series comparison table (scrolls sideways on small screens)"><table class="series"><caption class="sr">Sliding window series compared</caption><thead><tr>{th}</tr></thead><tbody>{tr}</tbody></table></div>
<div class="depth"><div class="hd"><div><div class="kicker">(Opening height)</div><h3 class="h3" style="margin-top:12px">Maximum height by series</h3></div><p class="muted small" style="max-width:34ch">Maximum heights in mm, from the product specification.</p></div><div class="bars">{bars}</div></div></div>'''
    if c.get("gallery"):
        k = c["slug"]
        gal = ""
        for n in range(1, c["gallery"] + 1):
            alt = "%s image %d" % (c["name"], n)
            gal += '<div class="rv">' + slot("%s_%d" % (k, n), alt, r, cls="gal-media", tone="stone", frame="grid", label=alt + " (full page)", fit="contain") + "</div>"
        body += '<div class="gal">' + gal + "</div>"
        body += '<p class="muted soon-note">Specifications and product names for this range will be added here.</p>'
    ld = jsonld({"@context": "https://schema.org", "@type": "CollectionPage", "name": c["name"], "url": f'{SITE["url"]}/collections/{c["slug"]}/'})
    pg = head(f'{c["name"]} — Alveero', c["intro"][:290], r, f'/collections/{c["slug"]}/', ld) + nav(r) + f'''
<main id="main">
{crumbs(r, [("Products", r+"products/"), (c["name"], None)])}
<section class="wrap cat-head"><div><div class="kicker">(Collection {c["num"]:02d})</div><h1 class="display">{E(c["name"])}</h1></div><div><p class="cat-intro">{E(c["intro"])}</p><div class="legend"><span class="chip c">{len(items) if items else "Coming soon"}{" systems" if items else ""}</span><span class="chip">{E(c["line"])}</span></div></div></section>
<section class="wrap cat-body">{body}</section>
{cta_band(r, "Not sure which system fits?", "Tell us about your space.")}
<nav class="wrap pn" aria-label="Collection navigation"><a class="r" href="{r}collections/{nxt["slug"]}/"><span>Next collection {ARR}</span><b>{E(nxt["name"])}</b></a></nav>
</main>''' + footer(r)
    write(f'collections/{c["slug"]}/index.html', pg)

# ================================================================ PRODUCTS OVERVIEW
def build_products_index():
    r = "../"
    chips = "".join(f'<a class="chip" href="#{c["slug"]}">{E(c["name"])}</a>' for c in CATEGORIES)
    secs = ""
    for c in CATEGORIES:
        items = [p for p in PRODUCTS if p["category"] == c["slug"]]
        inner = prod_grid(items, r) if items else f'<p class="muted">Details and imagery to follow. <a class="ul" href="{r}collections/{c["slug"]}/">View {E(c["name"])}</a></p>'
        secs += f'<section class="psec" id="{c["slug"]}"><div class="psec-h"><div><div class="kicker">(Collection {c["num"]:02d})</div><h2 class="h2"><a href="{r}collections/{c["slug"]}/">{E(c["name"])}</a></h2></div><p class="muted">{E(c["line"])}</p></div>{inner}</section>'
    ld = jsonld({"@context": "https://schema.org", "@type": "ItemList", "name": "Alveero products", "itemListElement": [
        {"@type": "ListItem", "position": i + 1, "url": f'{SITE["url"]}/products/{p["slug"]}/', "name": p["name"]} for i, p in enumerate(PRODUCTS)]})
    pg = head("Products — Alveero Aluminium Systems", f"All {len(PRODUCTS)} Alveero systems: sliding windows, partitions, sliding and folding systems and shower cubicles, each with specifications and key features. Railings and doors to follow.", r, "/products/", ld) + nav(r) + f'''
<main id="main">
{crumbs(r, [("Products", None)])}
<section class="wrap cat-head"><div><div class="kicker">(All products)</div><h1 class="display">Products</h1></div><div><p class="cat-intro">{len(PRODUCTS)} systems across windows, partitions, sliding and folding doors and shower cubicles. Open any product for its tagline, specification table and key features.</p><div class="legend">{chips}</div></div></section>
<div class="wrap">{secs}</div>
{cta_band(r)}</main>''' + footer(r)
    write("products/index.html", pg)

# ================================================================ CONTACT
def build_contact():
    r = "../"
    opts = ""
    for c in CATEGORIES:
        items = [p for p in PRODUCTS if p["category"] == c["slug"]]
        if items: opts += f'<optgroup label="{E(c["name"])}">' + "".join(f'<option value="{p["slug"]}">{E(p["name"])}{" ("+p["code"]+")" if p.get("code") else ""}</option>' for p in items) + "</optgroup>"
    opts += '<optgroup label="Other"><option value="railings">Railings</option><option value="doors">Doors</option><option value="other">Something else</option></optgroup>'
    ph = ' <span class="ph-note dark">placeholder — to confirm</span>' if SITE["contact_is_placeholder"] else ""
    pg = head("Contact & Enquiry — Alveero", "Send an enquiry to Alveero about windows, partitions, sliding and folding systems, shower cubicles, railings or doors.", r, "/contact/") + nav(r) + f'''
<main id="main">
{crumbs(r, [("Contact", None)])}
<section class="wrap cat-head"><div><div class="kicker">(Contact)</div><h1 class="display">Let’s talk.</h1></div><div><p class="cat-intro">Tell us about your space and the system you are considering. We will come back with the details.</p></div></section>
<section class="wrap contact"><form class="enq" id="enquire" data-mailto="{E(SITE["email"])}" novalidate>
<div class="f"><label for="f-name">Name</label><input id="f-name" name="name" autocomplete="name" required></div>
<div class="f"><label for="f-contact">Phone or email</label><input id="f-contact" name="contact" autocomplete="email" required></div>
<div class="f full"><label for="f-product">Product</label><select id="f-product" name="product"><option value="">Select a product (optional)</option>{opts}</select></div>
<div class="f full"><label for="f-msg">Your message</label><textarea id="f-msg" name="msg" rows="5" placeholder="Opening size, project type, quantity…"></textarea></div>
<button class="btn" type="submit"><span class="pill">Send enquiry</span><span class="circ">{ARR}</span></button>
<p class="note full" id="f-note" role="status">This opens your email app with the details filled in.</p></form>
<aside class="cinfo"><h2 class="h3">Contact details{ph}</h2><ul><li><span>Phone</span><a href="tel:{E(SITE["phone"].replace(" ",""))}">{E(SITE["phone"])}</a></li><li><span>Email</span><a href="mailto:{E(SITE["email"])}">{E(SITE["email"])}</a></li><li><span>Address</span>{E(SITE["address"])}</li></ul></aside></section>
</main>''' + footer(r)
    write("contact/index.html", pg)

def build_404():
    r = ""   # relative to site root; a <base href="/"> is injected on servers (404 is served from any URL depth)
    pg = head("Page not found — Alveero", "This page could not be found.", r, "/404.html", base404=True) + nav(r) + f'''
<main id="main" class="nf wrap"><div class="kicker">(404)</div><h1 class="display">Page not found.</h1><p class="cat-intro">The page you are looking for has moved or does not exist.</p><a class="btn" href="products/"><span class="pill">See all products</span><span class="circ">{ARR}</span></a></main>''' + footer(r, True)
    write("404.html", pg)

def build_redirects():
    stubs = {"windows.html": "collections/sliding-windows/", "partitions.html": "collections/partitions/", "showers.html": "collections/shower-cubicles/", "slyde.html": "products/slyde/"}
    for f, to in stubs.items():
        write(f, f'<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Moved — Alveero</title><meta name="robots" content="noindex"><script>if(location.protocol!=="file:")location.replace("{to}")</script><link rel="canonical" href="{SITE["url"]}/{to}"><meta http-equiv="refresh" content="0;url={to}index.html"></head><body><p>This page has moved to <a href="{to}index.html">{to}</a>.</p></body></html>')
    write("vercel.json", json.dumps({"cleanUrls": True, "trailingSlash": True, "redirects": [{"source": "/" + f.replace(".html", ""), "destination": "/" + to, "permanent": True} for f, to in stubs.items()] + [{"source": "/" + f, "destination": "/" + to, "permanent": True} for f, to in stubs.items()]}, indent=2))

def build_seo():
    urls = ["/", "/products/", "/contact/"] + [f"/collections/{c['slug']}/" for c in CATEGORIES] + [f"/products/{p['slug']}/" for p in PRODUCTS]
    write("sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + "".join(f"<url><loc>{SITE['url']}{u}</loc></url>\n" for u in urls) + "</urlset>\n")
    write("robots.txt", f"User-agent: *\nAllow: /\nSitemap: {SITE['url']}/sitemap.xml\n")

if __name__ == "__main__":
    build_home()
    for i, p in enumerate(PRODUCTS): build_product(i, p)
    for i, c in enumerate(CATEGORIES): build_category(i, c)
    build_products_index(); build_contact(); build_404(); build_redirects(); build_seo()
    print("built:", 1 + len(PRODUCTS) + len(CATEGORIES) + 3, "pages;", len(PRODUCTS), "product pages")
