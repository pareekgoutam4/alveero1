import Link from "next/link";
import { CATEGORIES, SITE } from "@/lib/content";
import { MailIcon, PhoneIcon, PinIcon } from "@/components/Icons";
import { CONTACT, whatsappUrl } from "@/lib/site-config";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="ft">
          <div>
            <Link href="/" className="wm">
              <span className="brand-lockup" role="img" aria-label="Alveero Architectural Aluminium Systems" />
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
              <li><a className="ci-line" href={CONTACT.phoneHref}><PhoneIcon />{CONTACT.phoneDisplay}</a></li>
              <li><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
              <li><a className="ci-line" href={`mailto:${CONTACT.email}`}><MailIcon />{CONTACT.email}</a></li>
              <li className="ci-line" style={{ alignItems: "flex-start" }}><PinIcon /><span>{CONTACT.address}</span></li>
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
