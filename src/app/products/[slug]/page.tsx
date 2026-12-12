import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Media from "@/components/Media";
import JsonLd from "@/components/JsonLd";
import Crumbs from "@/components/Crumbs";
import { ProductGrid } from "@/components/ProductCard";
import { Arrow, Back } from "@/components/Icons";
import { SITE } from "@/lib/content";
import InquiryForm from "@/components/InquiryForm";
import { QuoteButton } from "@/components/FloatingActions";
import { CAT, PRODUCTS, bySlug, highlights, related } from "@/lib/products";

export const dynamicParams = false;
export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

function meta(slug: string) {
  const p = bySlug(slug);
  if (!p) return null;
  const cat = CAT[p.category];
  const code = p.code ? ` (${p.code})` : "";
  const title = `${p.name}${code} — ${cat.name} | Alveero`;
  let desc = `${p.name}${code}: ${p.tagline} ${p.description}`;
  if (desc.length > 300) desc = desc.slice(0, 297).replace(/\s+\S*$/, "") + "…";
  return { p, cat, title, desc, code };
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const m = meta((await params).slug);
  if (!m) return {};
  const url = `/products/${m.p.slug}/`;
  return {
    title: m.title, description: m.desc, alternates: { canonical: url },
    openGraph: { type: "website", siteName: "Alveero", title: m.title, description: m.desc, url },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const m = meta((await params).slug);
  if (!m) notFound();
  const { p, cat } = m;
  const n = PRODUCTS.length;
  const k = PRODUCTS.indexOf(p);
  const prv = PRODUCTS[(k - 1 + n) % n], nxt = PRODUCTS[(k + 1) % n];
  const inquire = `/contact/?product=${cat.slug}#quote`;
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Product", name: p.name, description: p.description,
        brand: { "@type": "Brand", name: "Alveero" }, category: cat.name, ...(p.code ? { model: p.code } : {}),
        url: `${SITE.url}/products/${p.slug}/`,
        additionalProperty: p.spec.map(([a, b]) => ({ "@type": "PropertyValue", name: a, value: b })),
      }} />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE.url + "/" },
          { "@type": "ListItem", position: 2, name: "Products", item: SITE.url + "/products/" },
          { "@type": "ListItem", position: 3, name: cat.name, item: `${SITE.url}/collections/${cat.slug}/` },
          { "@type": "ListItem", position: 4, name: p.name }],
      }} />
      <main id="main">
        <Crumbs items={[["Products", "/products/"], [cat.name, `/collections/${cat.slug}/`], [p.name, null]]} />
        <section className="wrap pp-head">
          <div>
            <div className="kicker">(Product {String(k + 1).padStart(2, "0")} / {String(n).padStart(2, "0")})</div>
            <h1 className="display pp-name">{p.name}</h1>
            <p className="pp-tag">{p.tagline}</p>
          </div>
          <div className="pp-meta">
            {p.code && <span className="chip c">{p.code}</span>}<span className="chip">{cat.name}</span>
            <QuoteButton label={`Get a quote for ${p.name}`} product={cat.slug} />
          </div>
        </section>
        <section className="wrap">
          <figure className="pp-fig">
            <Media cands={p.images.main} alt={`${p.name} — ${p.caption}`} cls="pp-media" tone="stone" frame="grid" label={`${p.name} · main image`} fit="contain" eager sizes="100vw" />
            <figcaption>{p.caption}</figcaption>
          </figure>
          <div className="glance">{highlights(p).map(([a, b]) => (<div key={a}><b>{b}</b><span>{a}</span></div>))}</div>
        </section>
        <section className="wrap pp-body">
          <div className="pp-copy">
            <div className="kicker">(Overview)</div>
            <p className="pp-desc">{p.description}</p>
            <h2 className="h3">Key features</h2>
            <ul className="feat">{p.features.map((f) => (<li key={f}>{f}</li>))}</ul>
          </div>
          <div className="pp-spec">
            <h2 className="h3">Technical specification</h2>
            <table className="spec-t">
              <caption className="sr">{p.name} specification</caption>
              <thead><tr><th scope="col">Specification</th><th scope="col">Value</th></tr></thead>
              <tbody>{p.spec.map(([a, b]) => (<tr key={a}><th scope="row">{a}</th><td>{b}</td></tr>))}</tbody>
            </table>
            <p className="note">Finishes, colours and custom sizes: send us an inquiry — we will confirm what is available for this system.</p>
          </div>
        </section>
        <section className="wrap pp-profile">
          <div className="kicker">(System detail)</div>
          <Media cands={p.images.profile} alt={`${p.name} system detail`} cls="prof-media" tone="stone" frame="none" label={`${p.name} · system detail`} fit="contain" sizes="100vw" />
        </section>
        <section className="wrap pp-inq" id="inquire" aria-labelledby="pp-inq-h">
          <div className="csec-side">
            <div className="kicker">(Inquiry)</div>
            <h2 className="h2" id="pp-inq-h">Interested in {p.name}?</h2>
            <p className="muted">Tell us about your opening — sizes, quantity and city. Our team will get back to you with details and pricing.</p>
            <Link className="ul" href={inquire}>More ways to contact us</Link>
          </div>
          <div className="csec-form"><InquiryForm variant="product" defaultProduct={cat.slug} productName={`${p.name}${p.code ? ` (${p.code})` : ""}`} /></div>
        </section>
        <section className="sec wrap related">
          <div className="sec-head">
            <div><div className="kicker">(Related products)</div><h2 className="h2">You may also<br />like.</h2></div>
            <Link className="btn" href={`/collections/${cat.slug}/`}><span className="pill">All {cat.name}</span><span className="circ"><Arrow /></span></Link>
          </div>
          <ProductGrid items={related(p)} />
        </section>
        <nav className="wrap pn" aria-label="Product navigation">
          <Link href={`/products/${prv.slug}/`}><span><Back /> Previous</span><b>{prv.name}</b></Link>
          <Link className="r" href={`/products/${nxt.slug}/`}><span>Next <Arrow /></span><b>{nxt.name}</b></Link>
        </nav>
      </main>
    </>
  );
}
