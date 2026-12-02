import Link from "next/link";
import { Slot } from "@/components/Media";
import JsonLd from "@/components/JsonLd";
import CtaBand from "@/components/CtaBand";
import { Arrow } from "@/components/Icons";
import { findImage } from "@/lib/images";
import { CATEGORIES, FINISHES, GLASS_TYPES, IMAGES, SITE } from "@/lib/content";
import { PRODUCTS, inCategory, specValue } from "@/lib/products";

export const metadata = {
  alternates: { canonical: "/" },
  openGraph: { url: "/", type: "website", siteName: "Alveero", title: "Alveero — Architectural Aluminium Windows, Partitions & Shower Systems" },
};

const CARD_TONES = ["stone", "lilac", "", "green", "stone", "dark"];
const CARD_FRAMES = ["grid", "grid", "three", "arch", "grid", "arch"];
const SPACES: [number, string, string][] = [[1, "stone", "grid"], [2, "dark", "arch"], [3, "lilac", ""], [4, "", "three"], [5, "green", "arch"], [6, "stone", "grid"]];

export default function Home() {
  const hero = findImage(IMAGES.hero);
  const wh = hero?.width ? { width: hero.width, height: hero.height } : {};
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Organization", name: "Alveero", url: SITE.url,
        description: "Architectural aluminium windows, partitions, sliding and folding systems, shower cubicles, railings and doors." }} />
      <main id="main">
        <section className="hero" id="top">
          {hero ? (
            <div className="media has-img hero-media" data-tone="dark">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="bgblur" src={hero.src} alt="" aria-hidden="true" {...wh} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="fg" src={hero.src} alt="Interior with an Alveero aluminium and glass system" {...wh} fetchPriority="high" />
            </div>
          ) : (
            <div className="media ph hero-media" data-tone="dark" data-frame="arch" role="img" aria-label="Hero image to be supplied"><span className="slot">Image · hero</span></div>
          )}
          <div className="inner">
            <h1 className="wordmark">ALVEERO</h1>
            <p className="tag">{SITE.tagline}</p>
            <p className="sub">Architectural aluminium systems — windows, partitions, sliding &amp; folding systems, shower cubicles, railings and doors.</p>
            <Link className="btn inv hero-btn" href="/products/"><span className="pill">Explore products</span><span className="circ"><Arrow /></span></Link>
          </div>
          <div className="meta">
            <a className="scroll" href="#about"><span className="oval" aria-hidden="true" /><span>Scroll down</span></a>
            <span className="r">Windows · Partitions · Sliding &amp; Folding · Showers</span>
          </div>
        </section>

        <section className="manifesto wrap" id="about">
          <div className="kicker rv">(About)</div>
          <div className="mf-top" style={{ marginTop: 28 }}>
            <div className="mf-title"><h2 className="display">Every space</h2><span className="trail rv d1">has a story. <em>Every frame shapes it.</em></span></div>
            <div className="mf-copy rv d2">
              <p>Some spaces make you pause. The way sunlight finds its way in, the way a view becomes part of your home, the way every detail comes together to create a feeling.</p>
              <p>At Alveero, we believe that the beauty of a space lies not only in what we see, but in how it makes us feel.</p>
              <a className="btn" href="#collections"><span className="pill">Explore collections</span><span className="circ"><Arrow /></span></a>
            </div>
          </div>
          <div className="mf-imgs">
            <div className="rv"><Slot k="about_a" alt="Glass partition" cls="a" tone="stone" label="about A" /></div>
            <div className="rv d1"><Slot k="about_b" alt="Interior with aluminium system" cls="b" frame="grid" label="about B" /></div>
          </div>
          <div className="quote-row">
            <div className="rv"><div className="n">(01)</div><p>Inspired by modern architecture and the art of thoughtful design.</p></div>
            <div className="rv d1"><div className="n">(02)</div><p>A window is more than a frame. A partition is more than a boundary.</p></div>
            <div className="rv d2"><div className="n">(03)</div><p>They shape perspectives, connect spaces, and create room for life to unfold.</p></div>
          </div>
        </section>

        <section className="sec wrap" id="collections">
          <div className="sec-head">
            <div><div className="kicker rv">(Collections)</div><h2 className="h2 rv">Six collections,<br />one quiet language.</h2></div>
            <p className="side rv">Aluminium systems that blend elegance with everyday function — bringing light, openness and character into the spaces we live in.</p>
          </div>
          <div className="coll">
            {CATEGORIES.map((c, i) => (
              <Link key={c.slug} className="card rv" href={`/collections/${c.slug}/`}>
                <Slot k={`cat_${c.slug}`} alt={c.name} cls="c-media" tone={CARD_TONES[i]} frame={CARD_FRAMES[i]} label={c.name} fit="contain" />
                <div className="cap">
                  <div><h3 className="t">{c.name}</h3><div className="d">{c.line}</div></div>
                  <span className="ring" aria-hidden="true"><Arrow /></span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="band" id="range">
          <div className="wrap">
            <div className="top">
              <div><div className="kicker light rv">(The range)</div><h2 className="h2 band-h rv d1">{PRODUCTS.length} systems,<br />each with its own page.</h2></div>
              <p className="rv d2">Windows, partitions, sliding and folding systems and shower cubicles — each with a specification table and key features. Railings and doors follow.</p>
            </div>
            <div className="contents">
              {CATEGORIES.map((c) => {
                const items = inCategory(c.slug);
                return (
                  <div className="ct" key={c.slug}>
                    <h3><Link href={`/collections/${c.slug}/`}><span>{String(c.num).padStart(2, "0")}</span>{c.name}</Link></h3>
                    <ul>
                      {items.length ? items.map((p) => (
                        <li key={p.slug}><Link href={`/products/${p.slug}/`}><span>{p.name}</span><em>{p.code || specValue(p, "Type") || ""}</em></Link></li>
                      )) : <li className="soon">Details to follow</li>}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="sec wrap" id="spaces">
          <div className="sec-head">
            <div><div className="kicker rv">(Selected spaces)</div><h2 className="h2 rv">Light finds<br />its way in.</h2></div>
            <p className="side rv">A glimpse of spaces shaped with slim aluminium frames and glass. Project details to follow.</p>
          </div>
          <div className="spaces">
            {SPACES.map(([i, t, f]) => (
              <div key={i} className={`sp s${i} rv${i % 2 === 0 ? " d1" : ""}`}>
                <Slot k={`space_${i}`} alt={`Selected space ${i}`} tone={t} frame={f} label={`Selected space ${String(i).padStart(2, "0")}`} />
                <div className="cap"><span>Selected space {String(i).padStart(2, "0")}</span><span>Details to follow</span></div>
              </div>
            ))}
          </div>
        </section>

        <section className="sec wrap" id="finishes">
          <div className="sec-head">
            <div><div className="kicker rv">(Glass &amp; finishes)</div><h2 className="h2 rv">Choose the glass,<br />then the finish.</h2></div>
            <p className="side rv">Glass types as listed in our product information. Thickness ranges are on every product page.</p>
          </div>
          <div className="gf">
            <div className="tile rv"><h3 className="h3">Glass types</h3>
              <ul className="glass-list">{GLASS_TYPES.map(([n, d]) => (<li key={n}><b>{n}</b><span>{d}</span></li>))}</ul>
            </div>
            <div className="tile rv d1" style={{ background: "var(--soft2)" }}><h3 className="h3">Finishes &amp; colours</h3>
              {FINISHES.length ? (
                <ul className="swatches">{FINISHES.map(([n, v]) => (<li key={n}><i style={{ background: v }} />{n}</li>))}</ul>
              ) : (
                <p className="muted">Finishes and colour options are shared on request — tell us what you have in mind and we will confirm what is available for your system.</p>
              )}
              <Link className="btn" href="/contact/"><span className="pill">Ask about finishes</span><span className="circ"><Arrow /></span></Link>
            </div>
          </div>
        </section>

        <section className="sec wrap" id="why">
          <div className="sec-head"><div><div className="kicker rv">(Why Alveero)</div><h2 className="h2 rv">More than<br />a frame.</h2></div></div>
          <div className="why">
            <div className="tile rv"><div className="row"><h3 className="h3">Slim by design</h3><span className="num">01</span></div><p>Profiles that step back, so the glass, the light and the view take the lead in every room.</p></div>
            <div className="rv d1"><Slot k="why_a" alt="Slim aluminium frame detail" cls="hide-m" tone="stone" frame="grid" label="why A" fit="contain" /></div>
            <div className="rv"><Slot k="why_b" alt="Shower enclosure" cls="hide-m" tone="dark" frame="arch" label="why B" fit="contain" /></div>
            <div className="why-col">
              <div className="tile rv d1"><div className="row"><h3 className="h3">One considered range</h3><span className="num">02</span></div><p>Windows, partitions, sliding systems and shower cubicles that share one design language from room to room.</p></div>
              <div className="tile rv d2" style={{ background: "var(--soft2)" }}><div className="row"><h3 className="h3">Made for how it feels</h3><span className="num">03</span></div><p>Every system is chosen for how a space feels to live in — open, calm and full of light — not only how it looks.</p></div>
            </div>
          </div>
        </section>

        <section className="sec wrap" id="founder">
          <div className="founder">
            <div className="rv"><Slot k="founder" alt="Sreyansh Jain" cls="fp" tone="stone" frame="portrait" label="founder portrait" /></div>
            <div>
              <div className="kicker rv">(Founder)</div>
              <h2 className="name rv">Sreyansh Jain</h2>
              <div className="role rv"><span className="chip c">Founder, Alveero</span><span className="chip">Founder &amp; CMD, WoodGuru</span><span className="chip">Surat</span></div>
              <p className="rv d1">Alveero is founded by Sreyansh Jain, Founder and CMD of WoodGuru in Surat. His journey with WoodGuru began in 2016; Alveero carries that experience into architectural aluminium systems.</p>
              <div className="facts rv d2"><div><b>2016</b><span>WoodGuru founded</span></div><div><b>Surat</b><span>Gujarat, India</span></div><div><b>Alveero</b><span>Aluminium systems</span></div></div>
            </div>
          </div>
        </section>
      </main>
      <CtaBand />
    </>
  );
}
