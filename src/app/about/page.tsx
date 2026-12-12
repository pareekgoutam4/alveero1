import Link from "next/link";
import type { Metadata } from "next";
import Crumbs from "@/components/Crumbs";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import { Slot } from "@/components/Media";
import { Arrow } from "@/components/Icons";
import { QuoteButton } from "@/components/FloatingActions";
import { CATEGORIES, SITE } from "@/lib/content";
import { CONTACT } from "@/lib/site-config";

const description = "Alveero is a Surat-based brand of architectural aluminium windows, partitions, sliding & folding systems and shower cubicles — slim profiles, the right glass and clean detailing, from selection to installation.";
export const metadata: Metadata = {
  title: "About Alveero — Architectural Aluminium & Glass Systems, Surat",
  description, alternates: { canonical: "/about/" },
  openGraph: { type: "website", siteName: "Alveero", title: "About Alveero", description, url: "/about/" },
};

const APPROACH: [string, string][] = [
  ["Slim, precise profiles", "Aluminium profiles engineered to be as slim as the opening allows, so the glass — not the frame — becomes the view."],
  ["The right glass for the room", "Toughened, laminated and double-glazed (DGU) options, chosen for safety, for quieter rooms and for thermal comfort where it matters."],
  ["Clean detailing", "Low tracks, neat interlocks and concealed fixings that sit quietly with modern architecture and interiors."],
  ["One partner, start to finish", "Help choosing the system, sizing and glass, followed by coordinated supply and installation — one team from first visit to handover."],
];

const PARTNERS: [string, string][] = [
  ["Homeowners", "Brighter, quieter rooms and openings that make the most of every view."],
  ["Architects", "Slim sightlines, clear specifications and systems that respect the design intent."],
  ["Interior designers", "Glass partitions, sliding and shower systems that keep interiors open and light."],
  ["Builders & developers", "One consistent range across windows, partitions and showers for residential and commercial projects."],
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "AboutPage", name: "About Alveero", url: `${SITE.url}/about/`,
        about: { "@type": "Organization", name: "Alveero", url: SITE.url, email: CONTACT.email, telephone: CONTACT.phoneDisplay,
          address: { "@type": "PostalAddress", streetAddress: "227 SK Industrial Society 2, Saga Furniture Lane, near Sosyo Circle, U M Road", addressLocality: "Surat", addressRegion: "Gujarat", postalCode: "395017", addressCountry: "IN" } } }} />
      <main id="main" className="about">
        <Crumbs items={[["About", null]]} />
        <section className="wrap cat-head">
          <div><div className="kicker">(About Alveero)</div><h1 className="display">Framing the way you feel.</h1></div>
          <div>
            <p className="cat-intro">Alveero is an architectural aluminium and glass systems brand from Surat, Gujarat. We make sliding windows, glass partitions, sliding and folding systems and shower cubicles for homes, offices and commercial spaces.</p>
          </div>
        </section>

        <section className="wrap ab-intro">
          <div className="ab-img rv"><Slot k="about_a" alt="Living room with full-height Alveero sliding glass overlooking a garden" cls="ab-media" label="About" fit="contain" sizes="(max-width: 820px) 100vw, 50vw" /></div>
          <div className="ab-copy rv d1">
            <div className="kicker">(Who we are)</div>
            <p className="ab-lead">Some spaces make you pause — the way sunlight finds its way in, the way a view becomes part of your home.</p>
            <p>Alveero was created around that feeling. A window is more than a frame and a partition is more than a boundary: together they decide how much light a room gets, how open it feels, how quiet it is and how it connects with the outdoors.</p>
            <p>So we design aluminium systems that step back. Slim profiles, the right glass and careful detailing let the architecture, the light and the view take the lead — in every room, with one consistent design language.</p>
          </div>
        </section>

        <section className="sec wrap ab-vision">
          <div className="kicker rv">(Our vision)</div>
          <p className="ab-quote rv">To make light, openness and calm part of everyday spaces — with aluminium and glass systems that look refined, work smoothly and are made to last.</p>
        </section>

        <section className="sec wrap">
          <div className="sec-head">
            <div><div className="kicker rv">(Our approach)</div><h2 className="h2 rv">Engineered to<br />disappear.</h2></div>
            <p className="side rv">How we think about every window, partition and shower system we supply.</p>
          </div>
          <ol className="ab-grid">
            {APPROACH.map(([t, d], i) => (
              <li className="ab-cell rv" key={t}><span className="ab-n">{String(i + 1).padStart(2, "0")}</span><h3 className="ab-t">{t}</h3><p>{d}</p></li>
            ))}
          </ol>
        </section>

        <section className="sec wrap">
          <div className="sec-head">
            <div><div className="kicker rv">(What we make)</div><h2 className="h2 rv">One range,<br />room to room.</h2></div>
            <Link className="btn rv" href="/products/"><span className="pill">View all products</span><span className="circ"><Arrow /></span></Link>
          </div>
          <ul className="ab-cats">
            {CATEGORIES.map((c) => (
              <li key={c.slug} className="rv"><Link href={`/collections/${c.slug}/`}><span className="ab-n">{String(c.num).padStart(2, "0")}</span><b>{c.name}</b><em>{c.line}</em><Arrow /></Link></li>
            ))}
          </ul>
        </section>

        <section className="sec wrap">
          <div className="sec-head">
            <div><div className="kicker rv">(Who we work with)</div><h2 className="h2 rv">Built for the people<br />who shape spaces.</h2></div>
          </div>
          <ul className="ab-grid ab-partners">
            {PARTNERS.map(([t, d]) => (<li className="ab-cell rv" key={t}><h3 className="ab-t">{t}</h3><p>{d}</p></li>))}
          </ul>
        </section>

        <section className="sec wrap ab-visit">
          <div className="ab-visit-in rv">
            <div>
              <div className="kicker">(Visit us)</div>
              <h2 className="h3" style={{ marginTop: 14 }}>See the systems in person at our Surat showroom.</h2>
              <p className="muted">{CONTACT.address}</p>
            </div>
            <div className="ab-visit-act">
              <QuoteButton label="Get a free quote" />
              <Link className="btn" href="/contact/#showroom"><span className="pill">Plan a visit</span><span className="circ"><Arrow /></span></Link>
            </div>
          </div>
        </section>
      </main>
      <CtaBand />
    </>
  );
}
