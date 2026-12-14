import Link from "next/link";
import Image from "next/image";
import { CATEGORIES, SITE } from "@/lib/content";
import { CONTACT, whatsappUrl } from "@/lib/site-config";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="ft">
          <div>
            <Link href="/" className="wm">
              <Image className="brand-logo" src="/img/alveero-mark.png" unoptimized alt="Alveero" width={264} height={44} />
            </Link>
            <p className="note">Architectural aluminium systems. {SITE.tagline}</p>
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
              <li><Link href="/about/">About Alveero</Link></li>
              <li><Link href="/#spaces">Spaces &amp; applications</Link></li>
              <li><Link href="/#finishes">Glass guide</Link></li>
              <li><Link href="/#why">Why Alveero</Link></li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li><a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a></li>
              <li><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
              <li><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
              <li><a href={CONTACT.mapsUrl} target="_blank" rel="noopener noreferrer">{CONTACT.address}</a></li>
              <li><Link href="/contact/">Inquiry &amp; free quote</Link></li>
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
