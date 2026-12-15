import CollectionGallery from "@/components/CollectionGallery";
import Link from "next/link";
import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import CtaBand from "@/components/CtaBand";
import Crumbs from "@/components/Crumbs";
import { ProductGrid } from "@/components/ProductCard";
import { CATEGORIES, SITE } from "@/lib/content";
import { PRODUCTS, inCategory } from "@/lib/products";

const description = `All ${PRODUCTS.length} Alveero systems: sliding windows, partitions, sliding and folding systems and shower cubicles, each with specifications and key features.`;
export const metadata: Metadata = {
  title: "Products | Alveero Aluminium Systems", description, alternates: { canonical: "/products/" },
  openGraph: { type: "website", siteName: "Alveero", title: "Products | Alveero Aluminium Systems", description, url: "/products/" },
};

export default function ProductsPage() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ItemList", name: "Alveero products",
        itemListElement: PRODUCTS.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE.url}/products/${p.slug}/`, name: p.name })) }} />
      <main id="main">
        <Crumbs items={[["Products", null]]} />
        <section className="wrap cat-head">
          <div><h1 className="display">Products</h1></div>
          <div>
            <p className="cat-intro">{PRODUCTS.length} systems across windows, partitions, sliding and folding doors and shower cubicles. Open any product for its tagline, specification table and key features.</p>
            <div className="legend">{CATEGORIES.map((c) => (<a className="chip" key={c.slug} href={`#${c.slug}`}>{c.name}</a>))}</div>
          </div>
        </section>
        <div className="wrap">
          {CATEGORIES.map((c) => {
            const items = inCategory(c.slug);
            return (
              <section className="psec" id={c.slug} key={c.slug}>
                <div className="psec-h">
                  <div><h2 className="h2"><Link href={`/collections/${c.slug}/`}>{c.name}</Link></h2></div>
                  {c.line && <p className="muted">{c.line}</p>}
                </div>
                {items.length ? <ProductGrid items={items} /> : (
                  <>
                    <CollectionGallery category={c} productGrid />
                    <p className="muted"><Link className="ul" href={`/collections/${c.slug}/`}>View {c.name}</Link></p>
                  </>
                )}
              </section>
            );
          })}
        </div>
        <CtaBand />
      </main>
    </>
  );
}
