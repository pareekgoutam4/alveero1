import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Slot } from "@/components/Media";
import JsonLd from "@/components/JsonLd";
import CtaBand from "@/components/CtaBand";
import Crumbs from "@/components/Crumbs";
import { ProductGrid } from "@/components/ProductCard";
import { Arrow } from "@/components/Icons";
import { CATEGORIES, SITE } from "@/lib/content";
import { inCategory, specValue } from "@/lib/products";

export const dynamicParams = false;
export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const slug = (await params).slug;
  const c = CATEGORIES.find((x) => x.slug === slug);
  if (!c) return {};
  const title = `${c.name} — Alveero`;
  const description = c.intro.slice(0, 290);
  const url = `/collections/${c.slug}/`;
  return { title, description, alternates: { canonical: url }, openGraph: { type: "website", siteName: "Alveero", title, description, url } };
}

const mm = (v: string | undefined) => parseInt((v ?? "0").split(" ")[0], 10);

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug;
  const i = CATEGORIES.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const c = CATEGORIES[i];
  const nxt = CATEGORIES[(i + 1) % CATEGORIES.length];
  const items = inCategory(c.slug);
  const cols: [string, string | null][] = [["Series", null], ["2-track", "2 Track Width"], ["3-track", "3 Track Width"], ["Track bottom", "Track Bottom Height"], ["Interlock", "Interlock Size"], ["Max height", "Maximum Height"], ["Glass", "Glass Thickness"], ["Glass type", "Glass Type"]];
  const mx = Math.max(...items.map((p) => mm(specValue(p, "Maximum Height"))), 0);
  const sorted = [...items].sort((a, b) => mm(specValue(a, "Maximum Height")) - mm(specValue(b, "Maximum Height")));
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "CollectionPage", name: c.name, url: `${SITE.url}/collections/${c.slug}/` }} />
      <main id="main">
        <Crumbs items={[["Products", "/products/"], [c.name, null]]} />
        <section className="wrap cat-head">
          <div><div className="kicker">(Collection {String(c.num).padStart(2, "0")})</div><h1 className="display">{c.name}</h1></div>
          <div>
            <p className="cat-intro">{c.intro}</p>
            <div className="legend"><span className="chip c">{items.length ? `${items.length} systems` : "Coming soon"}</span><span className="chip">{c.line}</span></div>
          </div>
        </section>
        <section className="wrap cat-body">
          {items.length > 0 && <ProductGrid items={items} />}
          {c.slug === "sliding-windows" && (
            <div className="cmp">
              <div className="kicker">(Compare)</div>
              <h2 className="h2">Series at a glance.</h2>
              <div className="table-wrap" tabIndex={0} role="region" aria-label="Sliding window series comparison table (scrolls sideways on small screens)">
                <table className="series">
                  <caption className="sr">Sliding window series compared</caption>
                  <thead><tr>{cols.map(([a]) => (<th scope="col" key={a}>{a}</th>))}</tr></thead>
                  <tbody>
                    {items.map((p) => (
                      <tr key={p.slug}>
                        <th scope="row"><Link href={`/products/${p.slug}/`}><b>{p.name}</b> <span className="code">{p.code}</span></Link></th>
                        {cols.slice(1).map(([a, k]) => (<td key={a}>{specValue(p, k!)}</td>))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="depth">
                <div className="hd">
                  <div><div className="kicker">(Opening height)</div><h3 className="h3" style={{ marginTop: 12 }}>Maximum height by series</h3></div>
                  <p className="muted small" style={{ maxWidth: "34ch" }}>Maximum heights in mm, from the product specification.</p>
                </div>
                <div className="bars">
                  {sorted.map((p) => (
                    <div className="bar" key={p.slug}><span>{p.name}</span><div className="track"><div className="fill" style={{ width: `${(mm(specValue(p, "Maximum Height")) / mx * 100).toFixed(1)}%` }} /></div><span className="v">{specValue(p, "Maximum Height")}</span></div>
                  ))}
                </div>
              </div>
            </div>
          )}
          {c.gallery && (
            <>
              <div className="gal">
                {Array.from({ length: c.gallery }, (_, n) => n + 1).map((n) => (
                  <div className="rv" key={n}><Slot k={`${c.slug}_${n}`} alt={`${c.name} image ${n}`} cls="gal-media" tone="stone" frame="grid" label={`${c.name} image ${n} (full page)`} fit="contain" /></div>
                ))}
              </div>
              <p className="muted soon-note">Specifications and product names for this range will be added here.</p>
            </>
          )}
        </section>
        <CtaBand title="Not sure which system fits?" sub="Tell us about your space." />
        <nav className="wrap pn" aria-label="Collection navigation">
          <Link className="r" href={`/collections/${nxt.slug}/`}><span>Next collection <Arrow /></span><b>{nxt.name}</b></Link>
        </nav>
      </main>
    </>
  );
}
