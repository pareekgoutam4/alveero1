import Link from "next/link";
import { highlights, type Product } from "@/lib/products";
import Media from "./Media";
import { Arrow } from "./Icons";

export function ProductCard({ p }: { p: Product }) {
  return (
    <Link className="pcard rv" href={`/products/${p.slug}/`}>
      <Media cands={[`img/catalog/${p.slug}`, p.images.main]} alt={`${p.name} ${p.caption}`} cls="pc-media" tone="stone" frame="grid" label={p.name} fit="contain" />
      <div className="pc-body">
        <div className="pc-top"><h3>{p.name}</h3>{p.code && <span className="code">{p.code}</span>}</div>
        <p>{p.tagline}</p>
        <div className="pc-chips">
          {highlights(p).slice(0, 2).map(([k, v]) => (<span className="chip" key={k}>{k} {v}</span>))}
        </div>
      </div>
      <span className="ring" aria-hidden="true"><Arrow /></span>
    </Link>
  );
}

export function ProductGrid({ items, cls = "" }: { items: Product[]; cls?: string }) {
  return <div className={`pgrid ${cls}`}>{items.map((p) => (<ProductCard key={p.slug} p={p} />))}</div>;
}
