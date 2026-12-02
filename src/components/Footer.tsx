import Link from "next/link";
import { CATEGORIES, SITE } from "@/lib/content";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="ft">
          <div>
            <div className="wm">ALVEERO</div>
            <p className="note">Architectural aluminium systems. {SITE.tagline}</p>
            <p className="note" style={{ marginTop: 8 }}>Wordmark is a placeholder until the final logo arrives.</p>
          </div>
          <div>
            <h4>Products</h4>
            <ul>
              {CATEGORIES.map((c) => (<li key={c.slug}><Link href={`/collections/${c.slug}/`}>{c.name}</Link></li>))}
              <li><Link href="/products/">All products</Link></li>
            </ul>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              <li><Link href="/#about">About</Link></li>
              <li><Link href="/#spaces">Selected spaces</Link></li>
              <li><Link href="/#finishes">Glass &amp; finishes</Link></li>
              <li><Link href="/#why">Why Alveero</Link></li>
              <li><Link href="/#founder">Founder</Link></li>
            </ul>
          </div>
          <div>
            <h4>Contact{SITE.contactIsPlaceholder && <> <span className="ph-note">placeholder</span></>}</h4>
            <ul>
              <li><a href={`tel:${SITE.phone.replace(/ /g, "")}`}>{SITE.phone}</a></li>
              <li><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
              <li>{SITE.address}</li>
              <li><Link href="/contact/">Enquiry form</Link></li>
            </ul>
          </div>
        </div>
        <div className="legal">
          <span>© 2026 Alveero. All rights reserved.</span>
          <span>Specifications as supplied · finishes and sizes on request</span>
        </div>
      </div>
    </footer>
  );
}
