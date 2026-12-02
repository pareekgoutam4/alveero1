# LEGACY — superseded by tools/build.py (do not run: it would overwrite the new pages with the old 4-page layout).
# Generates the static Alveero site pages into /workspace/alveero-website
import os
import os.path as _p; OUT=_p.dirname(_p.dirname(_p.abspath(__file__)))
ARR='<svg class="arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 12L12 4M5.5 4H12v6.5"/></svg>'
BACK='<svg class="arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M10 3L5 8l5 5"/></svg>'
def M(key,cls="",tone="",frame="",alt=""):
    a=f' data-tone="{tone}"' if tone else ''
    a+=f' data-frame="{frame}"' if frame else ''
    return f'<div class="media {cls}" data-img="{key}"{a} data-alt="{alt}"></div>'

def head(title,desc):
    return f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title><meta name="description" content="{desc}">
<link rel="preload" href="assets/fonts/geist-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="css/style.css"></head><body>
<div class="preloader"><span>ALVEERO</span></div>'''

def nav(on=""):
    def l(h,t,k): return f'<a href="{h}"{" class=on" if k==on else ""}>{t}</a>'
    return f'''<nav class="nav" aria-label="Main"><a class="brand" href="index.html">ALVEERO</a>
<div class="links">{l("index.html#collections","Collections","c")}{l("index.html#spaces","Spaces","s")}{l("index.html#why","Why Alveero","w")}{l("index.html#founder","Founder","f")}</div>
<a class="nav-cta" href="#enquire">Enquire</a><button class="burger" aria-label="Menu"><i></i></button></nav>'''

def cta_footer():
    return f'''<section class="cta" id="enquire">{M("cta_bg","bg","dark","none","Alveero space")}
<div class="wrap stage"><div class="glass rv"><div class="q">Where light meets<br>the frame.</div>{M("cta_inset","","stone","three","Detail")}
<div class="c"><span>Thoughtfully framed spaces.</span><span>(Alveero)</span></div></div></div>
<div class="wrap end"><h2 class="h2 split">Planning a space? <span class="hl">Let’s frame it together.</span></h2>
<a class="btn inv rv" href="mailto:hello@alveero.example?subject=Alveero%20enquiry"><span class="pill">Talk to us</span><span class="circ">{ARR}</span></a></div></section>
<footer><div class="wrap"><div class="ft">
<div><div class="wm">ALVEERO</div><p class="note">Architectural aluminium systems. Framing the way you feel.</p><p class="note" style="margin-top:8px">Wordmark is a placeholder until the final logo arrives.</p></div>
<div><h4>Collections</h4><ul><li><a href="partitions.html">Partition systems</a></li><li><a href="showers.html">Shower systems</a></li><li><a href="slyde.html">Slyde Perfect Series</a></li><li><a href="windows.html">Window series</a></li></ul></div>
<div><h4>Explore</h4><ul><li><a href="index.html#about">About</a></li><li><a href="index.html#spaces">Selected spaces</a></li><li><a href="index.html#why">Why Alveero</a></li><li><a href="index.html#founder">Founder</a></li></ul></div>
<div><h4>Contact <span class="ph-note">placeholder</span></h4><ul><li><a href="tel:+910000000000">+91 00000 00000</a></li><li><a href="mailto:hello@alveero.example">hello@alveero.example</a></li><li>Address to confirm</li><li><a href="#">Instagram</a> · <a href="#">LinkedIn</a></li></ul></div>
</div><div class="legal"><span>© 2026 Alveero. All rights reserved.</span><span>Website preview · specifications on request</span></div></div></footer>
<script src="js/images.js"></script><script src="js/main.js"></script></body></html>'''

# ---------------- HOME ----------------
home = head("Alveero — Architectural Aluminium Systems","Alveero aluminium partitions, shower systems, sliding systems and windows. Framing the way you feel.") + nav() + f'''
<section class="hero" id="top">{M("hero","","dark","arch","Alveero hero space")}
<div class="inner"><h1 class="wordmark split">ALVEERO</h1><p class="tag rv d2">Framing the way you feel.</p><p class="sub rv d3">Architectural aluminium systems — partitions, showers, sliding systems and windows.</p></div>
<div class="meta"><a class="scroll" href="#about"><span class="oval"></span><span>Scroll down</span></a><span class="r">Partitions · Showers · Slyde · Windows</span></div></section>

<section class="manifesto wrap" id="about">
<div class="kicker rv">(About)</div>
<div class="mf-top" style="margin-top:28px"><div class="mf-title"><h2 class="display split">Every space</h2><span class="trail rv d1">has a story. <em>Every frame shapes it.</em></span></div>
<div class="mf-copy rv d2"><p>Some spaces make you pause. The way sunlight finds its way in, the way a view becomes part of your home, the way every detail comes together to create a feeling.</p>
<p>At Alveero, we believe that the beauty of a space lies not only in what we see, but in how it makes us feel.</p>
<a class="btn" href="#collections"><span class="pill">Explore collections</span><span class="circ">{ARR}</span></a></div></div>
<div class="mf-imgs"><div class="rv">{M("about_a","a","stone","","Glass partition")}</div><div class="rv d1">{M("about_b","b","","grid","Interior with aluminium system")}</div></div>
<div class="quote-row"><div class="rv"><div class="n">(01)</div><p>Inspired by modern architecture and the art of thoughtful design.</p></div>
<div class="rv d1"><div class="n">(02)</div><p>A window is more than a frame. A partition is more than a boundary.</p></div>
<div class="rv d2"><div class="n">(03)</div><p>They shape perspectives, connect spaces, and create room for life to unfold.</p></div></div>
</section>

<section class="sec wrap" id="collections">
<div class="sec-head"><div><div class="kicker rv">(Collections)</div><h2 class="h2 split">Four collections,<br>one quiet language.</h2></div><p class="side rv">Aluminium systems that blend elegance with everyday function — bringing light, openness and character into the spaces we live in.</p></div>
<div class="coll">
<a class="card c1 rv" href="partitions.html">{M("col_partitions","","stone","grid","Partition systems")}<div class="cap"><div><div class="t">Partitions</div><div class="d">Vanta · Glyde · Telos · Doma · Flexx</div></div><span class="ring">{ARR}</span></div></a>
<a class="card c2 tall rv d1" href="showers.html">{M("col_showers","","lilac","","Shower systems")}<div class="cap"><div><div class="t">Showers</div><div class="d">Aquora · Arka</div></div><span class="ring">{ARR}</span></div></a>
<a class="card c3 tall rv" href="slyde.html">{M("col_slyde","","","three","Slyde sliding system")}<div class="cap"><div><div class="t">Slyde</div><div class="d">Perfect Series · 45 mm · 3-shutter</div></div><span class="ring">{ARR}</span></div></a>
<a class="card c4 rv d1" href="windows.html">{M("col_windows","","green","grid","Window series")}<div class="cap"><div><div class="t">Windows</div><div class="d">Eight series · 26 to 42 mm</div></div><span class="ring">{ARR}</span></div></a>
</div></section>

<section class="band"><div class="wrap">
<div class="top"><div><div class="kicker light rv">(The range)</div><div style="margin-top:30px" class="rv d1">{M("band","","dark","arch","Detail")}</div></div><p class="rv d2">Sixteen systems, from a 7 mm telescopic partition to a 42 mm window series — each named, each made to disappear into the space.</p></div>
<div class="rows">
<a href="partitions.html" class="rv"><span class="no">01</span><span class="nm">Partition systems</span><span class="ds">Fixed, sliding, telescopic, fixed + door, slide-fold</span><span class="ring">{ARR}</span></a>
<a href="showers.html" class="rv"><span class="no">02</span><span class="nm">Shower systems</span><span class="ds">Aquora folding shower · Arka shower</span><span class="ring">{ARR}</span></a>
<a href="slyde.html" class="rv"><span class="no">03</span><span class="nm">Slyde Perfect Series</span><span class="ds">45 mm three-shutter sliding system</span><span class="ring">{ARR}</span></a>
<a href="windows.html" class="rv"><span class="no">04</span><span class="nm">Window series</span><span class="ds">Aero to Mira · ALV-1 to ALV-29</span><span class="ring">{ARR}</span></a>
</div></div></section>

<section class="sec wrap" id="spaces">
<div class="sec-head"><div><div class="kicker rv">(Selected spaces)</div><h2 class="h2 split">Light finds<br>its way in.</h2></div><p class="side rv">A glimpse of spaces shaped with slim aluminium frames and glass. Project details to follow.</p></div>
<div class="spaces">
<div class="sp s1 rv">{M("space_1","","stone","grid")}<div class="cap"><span>Selected space 01</span><span>Details to follow</span></div></div>
<div class="sp s2 rv d1">{M("space_2","","dark","arch")}<div class="cap"><span>Selected space 02</span><span>Details to follow</span></div></div>
<div class="sp s3 rv">{M("space_3","","lilac")}<div class="cap"><span>Selected space 03</span><span>Details to follow</span></div></div>
<div class="sp s4 rv d1">{M("space_4","","","three")}<div class="cap"><span>Selected space 04</span><span>Details to follow</span></div></div>
<div class="sp s5 rv">{M("space_5","","green","arch")}<div class="cap"><span>Selected space 05</span><span>Details to follow</span></div></div>
<div class="sp s6 rv d1">{M("space_6","","stone","grid")}<div class="cap"><span>Selected space 06</span><span>Details to follow</span></div></div>
</div></section>

<section class="sec wrap" id="why">
<div class="sec-head"><div><div class="kicker rv">(Why Alveero)</div><h2 class="h2 split">More than<br>a frame.</h2></div></div>
<div class="why">
<div class="tile rv"><div class="row"><h3 class="h3">Slim by design</h3><span class="num">01</span></div><p>Profiles that step back, so the glass, the light and the view take the lead in every room.</p></div>
<div class="rv d1 shift">{M("why_a","hide-m","stone","grid")}</div>
<div class="rv">{M("why_b","hide-m","dark","arch")}</div>
<div class="shift" style="display:grid;gap:inherit;row-gap:clamp(16px,2vw,28px)"><div class="tile rv d1"><div class="row"><h3 class="h3">One considered range</h3><span class="num">02</span></div><p>Partitions, showers, sliding systems and windows that share one design language from room to room.</p></div>
<div class="tile rv d2" style="background:var(--soft2)"><div class="row"><h3 class="h3">Made for how it feels</h3><span class="num">03</span></div><p>Every system is chosen for how a space feels to live in — open, calm and full of light — not only how it looks.</p></div></div>
</div></section>

<section class="sec wrap" id="founder" style="padding-top:clamp(160px,16vw,260px)">
<div class="founder"><div class="rv">{M("founder","","stone","portrait","Sreyansh Jain")}</div>
<div><div class="kicker rv">(Founder)</div><h2 class="name split">Sreyansh Jain</h2>
<div class="role rv"><span class="chip c">Founder, Alveero</span><span class="chip">Founder &amp; CMD, WoodGuru</span><span class="chip">Surat</span></div>
<p class="rv d1">Alveero is founded by Sreyansh Jain, Founder and CMD of WoodGuru in Surat. His journey with WoodGuru began in 2016; Alveero carries that experience into architectural aluminium systems.</p>
<div class="facts rv d2"><div><b>2016</b><span>WoodGuru founded</span></div><div><b>Surat</b><span>Gujarat, India</span></div><div><b>Alveero</b><span>Aluminium systems</span></div></div></div></div>
</section>
''' + cta_footer()

# ---------------- PRODUCT PAGES ----------------
REQ='<dd class="req">On request</dd>'
def spec(rows):
    out='<dl class="spec">'
    for k,v in rows:
        out+=f'<div><dt>{k}</dt>'+(REQ if v is None else f'<dd>{v}</dd>')+'</div>'
    return out+'</dl>'

def page(fname,title,kicker,heroKey,big,count,introH,introP,body,nextHref,nextName,navkey="c"):
    h=head(f"{title} — Alveero",f"Alveero {title}: series and specifications.")+nav(navkey)+f'''
<section class="p-hero">{M(heroKey,"","dark",{"hero_showers":"arch","hero_slyde":"three"}.get(heroKey,"grid"),title)}
<a class="back" href="index.html#collections">{BACK} All collections</a>
<div class="inner"><div><div class="kicker light rv">{kicker}</div><h1 class="display split" style="margin-top:14px">{big}</h1></div><div class="count rv d2">{count}</div></div></section>
<section class="wrap p-intro"><div><div class="kicker rv">(Overview)</div><h2 class="h2 split" style="margin-top:18px">{introH}</h2></div><div><p class="rv">{introP}</p>
<div class="legend rv d1"><span class="chip c">Section sizes as supplied, in mm</span><span class="chip">Glass, finish &amp; max size on request</span></div></div></section>
<section class="wrap">{body}
<a class="next" href="{nextHref}"><div><div class="kicker">(Next collection)</div><div class="h2" style="margin-top:14px">{nextName}</div></div><span class="ring">{ARR}</span></a></section>
'''+cta_footer()
    open(os.path.join(OUT,fname),"w").write(h)

def sysblock(i,total,name,key,op,section,rows,tone="",frame="grid"):
    return f'''<article class="sys"><div class="l rv"><div class="idx">({i:02d}/{total:02d})</div><h3 class="nm">{name}</h3><div class="op">{op}</div>
<span class="badge"><b>{section}</b> section</span></div>
<div class="r rv d1">{M(key,"",tone,frame,name)}{spec(rows)}</div></article>'''

parts=[("Vanta","vanta","Fixed","16 × 45","Fixed glass partition","stone","grid"),
       ("Glyde","glyde","Sliding","10 × 42","Sliding partition","","three"),
       ("Telos","telos","Telescopic","7 × 45","Telescopic partition","lilac","three"),
       ("Doma","doma","Fixed + Door","45 × 25","Fixed partition with door","green","arch"),
       ("Flexx","flexx","Sliding Folding (2+2)","35 × 16","Slide-fold partition, 2+2 leaves","stone","grid")]
body='<div class="systems">'+"".join(sysblock(i+1,5,n,k,op,s+" mm",[("Section (mm)",s),("Operation",op),("Type",t),("Glass",None),("Finish",None),("Max size",None)],tone,fr) for i,(n,k,op,s,t,tone,fr) in enumerate(parts))+'</div>'
page("partitions.html","Partition Systems","(Collection 01)","hero_partitions","Partitions","5 systems<br>Vanta · Glyde · Telos · Doma · Flexx",
 "Seamless glass,<br>quietly divided.","Glass partitions that connect spaces rather than close them. Five systems — fixed, sliding, telescopic, fixed with door and slide-fold — each with its own slim aluminium section.",body,"showers.html","Showers")

sh=[("Aquora","aquora","Folding Shower","16 × 45","Folding shower enclosure","lilac","three"),
    ("Arka","arka","Shower","50 × 16","Shower enclosure","stone","arch")]
body='<div class="systems">'+"".join(sysblock(i+1,2,n,k,op,s+" mm",[("Section (mm)",s),("Operation",op),("Type",t),("Glass",None),("Finish",None),("Max size",None)],tone,fr) for i,(n,k,op,s,t,tone,fr) in enumerate(sh))+'</div>'
page("showers.html","Shower Systems","(Collection 02)","hero_showers","Showers","2 systems<br>Aquora · Arka",
 "Calm, framed<br>in glass.","Shower enclosures that bring the same slim, considered framing into the bath. Two systems, Aquora and Arka.",body,"slyde.html","Slyde")

body=f'''<div class="systems"><article class="sys"><div class="l rv"><div class="idx">(01/01)</div><h3 class="nm">Slyde</h3><div class="op">Perfect Series · 3-shutter sliding</div>
<span class="badge"><b>45 mm</b> series</span></div><div class="r rv d1"><div class="diagram" aria-label="Three-shutter sliding diagram"><i></i><i></i><i></i><span>Illustrative: three sliding shutters</span></div>
<div style="height:16px"></div>{spec([("Series","45 mm"),("Operation","Sliding"),("Shutters","3"),("Glass",None),("Finish",None),("Max size",None)])}</div></article>
<article class="sys"><div class="l rv"><div class="idx">(In space)</div><h3 class="nm" style="font-size:clamp(36px,4vw,64px)">Wide openings,<br>gliding light.</h3></div><div class="r rv d1">{M("slyde","","","three","Slyde in a space")}</div></article></div>'''
page("slyde.html","Slyde Perfect Series","(Collection 03)","hero_slyde","Slyde","Perfect Series<br>45 mm · 3-shutter",
 "Three shutters,<br>one easy glide.","The Slyde Perfect Series is a 45 mm three-shutter sliding system, made for wide openings that move with ease.",body,"windows.html","Windows")

win=[("Aero","26","—","ALV-8"),("Aayam","29","—","ALV-1"),("Veyra","29","Hyco","ALV-14"),("Vyka","28","Gulf","ALV-17"),
     ("Axis","31","Gulf","ALV-20"),("Aaroh","35","Gulf","ALV-23"),("Vyom","42","Gulf","ALV-26"),("Mira","31","Mineral","ALV-29")]
bars="".join(f'<div class="bar"><span>{n}</span><div class="track"><div class="fill" data-w="{int(d)/42*100:.1f}%"></div></div><span class="v">{d} mm</span></div>' for n,d,_,_ in sorted(win,key=lambda x:int(x[1])))
rows="".join(f'<tr class="rv"><td class="nm">{n}</td><td>{d} mm</td><td>{t}</td><td><span class="code">{c}</span></td><td class="req">On request</td><td class="req">On request</td><td class="req">On request</td><td class="req">On request</td></tr>' for n,d,t,c in win)
body=f'''<div class="table-wrap"><table class="series"><thead><tr><th>Series</th><th>Depth</th><th>System</th><th>Code</th><th>Operation</th><th>Glass</th><th>Finish</th><th>Max size</th></tr></thead><tbody>{rows}</tbody></table></div>
<div class="depth rv"><div class="hd"><div><div class="kicker">(From slim to structural)</div><h3 class="h3" style="margin-top:12px">Series by profile depth</h3></div><p class="muted small" style="max-width:34ch">Depths as supplied, in mm. Choose by opening size and the look you want.</p></div><div class="bars">{bars}</div></div>'''
page("windows.html","Window Series","(Collection 04)","hero_windows","Windows","8 series<br>Aero → Mira · 26–42 mm",
 "A view becomes<br>part of home.","Eight window series, from the slim 26 mm Aero to the 42 mm Vyom. Each is listed with its profile depth, system and Alveero code; operation types and sizes are shared on request.",body,"partitions.html","Partitions")

open(os.path.join(OUT,"index.html"),"w").write(home)
print("ok")
