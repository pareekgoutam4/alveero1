import Link from "next/link";
import Image from "next/image";
import { Slot } from "@/components/Media";
import JsonLd from "@/components/JsonLd";
import CtaBand from "@/components/CtaBand";
import GlassGuide from "@/components/GlassGuide";
import { Arrow } from "@/components/Icons";
import { findImage } from "@/lib/images";
import { CATEGORIES, IMAGES, SITE } from "@/lib/content";

// Spaces & Applications — labels match what each photo shows
const SPACES: { k: string; title: string; system: string }[] = [
  { k: "space_1", title: "Living Room", system: "Floor-to-ceiling sliding glass to the garden" },
  { k: "space_2", title: "Bedroom", system: "Slim sliding windows" },
  { k: "space_3", title: "Office & Workspace", system: "Glass partitions and cabins" },
  { k: "space_4", title: "Staircase & Double-Height", system: "Glass railings and tall windows" },
  { k: "space_5", title: "Entrance & Courtyard", system: "Full-height glass doors" },
  { k: "space_6", title: "Verandah & Corridor", system: "Sliding glass walls that open up" },
];

export const metadata = {
  alternates: { canonical: "/" },
  openGraph: { url: "/", type: "website", siteName: "Alveero", title: "Alveero — Architectural Aluminium Windows, Partitions & Shower Systems" },
};


export default function Home() {
  const hero = findImage(IMAGES.hero);
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Organization", name: "Alveero", url: SITE.url,
        description: "Architectural aluminium windows, partitions, sliding and folding systems, shower cubicles, railings and doors." }} />
      <main id="main" className="home">
        <section className="hero" id="top">
          {hero ? (
            <div className="media has-img hero-media" data-tone="dark">
              <Image className="fg" src={hero.src} alt="Interior with an Alveero aluminium and glass system" fill priority sizes="100vw" />
            </div>
          ) : (
            <div className="media ph hero-media" role="img" aria-label="Hero image — put image here"><span className="slot">Put image here</span></div>
          )}
          <div className="inner">
            <h1 className="wordmark"><Image className="brand-logo" src="/img/alveero-mark.png" unoptimized alt="Alveero" width={816} height={136} priority /></h1>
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
          <div className="kicker rv">(About Alveero)</div>
          <div className="mf-top" style={{ marginTop: 28 }}>
            <h2 className="mf-statement rv">Every space has a story. <span>Every frame shapes it.</span></h2>
            <div className="mf-copy rv d2">
              <p>Alveero is a Surat-based brand of architectural aluminium windows, partitions, sliding and folding systems and shower cubicles — designed so the frame steps back and the light, the view and the space take the lead.</p>
              <p>We believe the beauty of a space lies not only in what we see, but in how it makes us feel.</p>
              <Link className="btn" href="/about/"><span className="pill">More about Alveero</span><span className="circ"><Arrow /></span></Link>
            </div>
          </div>
          <div className="mf-imgs">
            <figure className="mf-fig rv">
              <Slot k="about_a" alt="Living room with full-height glass overlooking a garden" cls="a" label="about A" sizes="(max-width: 600px) 100vw, 50vw" />
              <figcaption><span className="n">(01)</span><p><b>A window is more than a frame.</b> Full-height sliding glass turns the garden into part of the living room.</p></figcaption>
            </figure>
            <figure className="mf-fig rv d1">
              <Slot k="about_b" alt="Dining room with a ribbed glass partition" cls="b" label="about B" sizes="(max-width: 600px) 100vw, 50vw" />
              <figcaption><span className="n">(02)</span><p><b>A partition is more than a boundary.</b> Slim-framed glass separates dining from living while the light still flows through.</p></figcaption>
            </figure>
          </div>
        </section>

        <section className="sec wrap" id="collections">
          <div className="sec-head">
            <div><div className="kicker rv">(Collections)</div><h2 className="h2 rv">Our collections,<br />one quiet language.</h2></div>
            <p className="side rv">Aluminium systems that blend elegance with everyday function — bringing light, openness and character into the spaces we live in.</p>
          </div>
          <div className="coll">
            {CATEGORIES.map((c) => (
              <Link key={c.slug} className="card rv" href={`/collections/${c.slug}/`}>
                <Slot k={`cat_${c.slug}`} alt={c.name} cls="c-media" label={c.name} fit="contain" />
                <div className="cap">
                  <div><h3 className="t">{c.name}</h3><div className="d">{c.line}</div></div>
                  <span className="ring" aria-hidden="true"><Arrow /></span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="sec wrap" id="spaces">
          <div className="sec-head">
            <div><div className="kicker rv">(Spaces &amp; Applications)</div><h2 className="h2 rv">Where Alveero<br />fits in.</h2></div>
            <p className="side rv">See how our aluminium and glass systems work in real rooms — living rooms and bedrooms, offices, staircases, entrances and verandahs. Find your space, then the system that suits it.</p>
          </div>
          <div className="spaces">
            {SPACES.map((s, i) => (
              <figure key={s.k} className="sp rv">
                <Slot k={s.k} alt={`${s.title} — ${s.system}`} cls="sp-media" label={s.title} fit="contain"
                  sizes={i === 0 || i === 3 || i === 5 ? "(max-width: 600px) 100vw, 66vw" : "(max-width: 600px) 50vw, 42vw"} />
                <figcaption className="cap"><span>{s.title}</span><span>{s.system}</span></figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="sec wrap" id="finishes">
          <div className="sec-head">
            <div><div className="kicker rv">(Glass guide)</div><h2 className="h2 rv">Choose the glass,<br />then the finish.</h2></div>
            <p className="side rv">Four glass types, explained simply. Compare safety, sound, heat and light at a glance — and see which rooms each one suits best.</p>
          </div>
          <GlassGuide />
        </section>

        <section className="sec wrap" id="why">
          <div className="sec-head"><div><div className="kicker rv">(Why Alveero)</div><h2 className="h2 rv">More than<br />a frame.</h2></div></div>
          <div className="why">
            <div className="why-row rv">
              <div className="why-txt"><span className="num">01</span><div><h3 className="h3">Slim by design</h3><p>Profiles that step back, so the glass, the light and the view take the lead in every room.</p></div></div>
              <Slot k="why_1" alt="Slim by design" cls="why-media" fit="contain" label="Why Alveero 01" />
            </div>
            <div className="why-row rv">
              <div className="why-txt"><span className="num">02</span><div><h3 className="h3">One considered range</h3><p>Windows, partitions, sliding systems and shower cubicles that share one design language from room to room.</p></div></div>
              <Slot k="why_2" alt="One considered range" cls="why-media" fit="contain" label="Why Alveero 02" />
            </div>
            <div className="why-row rv">
              <div className="why-txt"><span className="num">03</span><div><h3 className="h3">Made for how it feels</h3><p>Every system is chosen for how a space feels to live in — open, calm and full of light — not only how it looks.</p></div></div>
              <Slot k="why_3" alt="Made for how it feels" cls="why-media" fit="contain" label="Why Alveero 03" />
            </div>
          </div>
        </section>
      </main>
      <CtaBand />
    </>
  );
}
