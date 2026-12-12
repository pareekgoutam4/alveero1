import type { Metadata } from "next";
import Crumbs from "@/components/Crumbs";
import InquiryForm from "@/components/InquiryForm";
import { WhatsAppIcon } from "@/components/FloatingActions";
import { Arrow } from "@/components/Icons";
import { CONTACT, whatsappUrl } from "@/lib/site-config";

const description = "Get a free quote, plan a visit to the Alveero showroom in Surat, or send a general inquiry about windows, partitions, sliding & folding systems and shower cubicles.";
export const metadata: Metadata = {
  title: "Contact & Inquiry — Alveero", description, alternates: { canonical: "/contact/" },
  openGraph: { type: "website", siteName: "Alveero", title: "Contact & Inquiry — Alveero", description, url: "/contact/" },
};

export default function ContactPage() {
  return (
    <main id="main" className="contact-page">
      <Crumbs items={[["Contact", null]]} />
      <section className="wrap cat-head">
        <div><div className="kicker">(Contact)</div><h1 className="display">Let’s talk.</h1></div>
        <div>
          <p className="cat-intro">Tell us about your space. Choose what you need below — a free quote, a showroom visit or a quick question.</p>
          <nav className="cjump" aria-label="Contact options">
            <a href="#quote"><span>01</span>Get a Free Quote</a>
            <a href="#showroom"><span>02</span>Visit Our Showroom</a>
            <a href="#general"><span>03</span>General Inquiry</a>
          </nav>
        </div>
      </section>

      <section className="wrap csec" id="quote" aria-labelledby="quote-h">
        <div className="csec-side">
          <div className="kicker">(01)</div>
          <h2 className="h2" id="quote-h">Get a free quote.</h2>
          <p className="muted">Share your product, city and requirements — opening sizes, number of windows or doors, site stage. Our team will come back with suitable systems and pricing.</p>
          <ul className="csteps">
            <li><b>1</b>Send your requirements</li>
            <li><b>2</b>We call to understand the space</li>
            <li><b>3</b>You receive options and a quote</li>
          </ul>
        </div>
        <div className="csec-form"><InquiryForm variant="quote" readUrlProduct /></div>
      </section>

      <section className="wrap csec" id="showroom" aria-labelledby="showroom-h">
        <div className="csec-side">
          <div className="kicker">(02)</div>
          <h2 className="h2" id="showroom-h">Visit our showroom.</h2>
          <p className="muted">See the systems, glass and finishes in person. Book a slot and we will confirm your visit.</p>
          <address className="caddr">
            <span className="cl">{CONTACT.showroomName}</span>
            {CONTACT.addressLines.map((l) => (<span key={l}>{l}</span>))}
          </address>
          <a className="btn" href={CONTACT.mapsUrl} target="_blank" rel="noopener noreferrer"><span className="pill">Open in Google Maps</span><span className="circ"><Arrow /></span></a>
        </div>
        <div className="csec-form"><InquiryForm variant="showroom" /></div>
      </section>

      <section className="wrap csec" id="general" aria-labelledby="general-h">
        <div className="csec-side">
          <div className="kicker">(03)</div>
          <h2 className="h2" id="general-h">General inquiry.</h2>
          <p className="muted">Questions about products, dealership or anything else — reach us directly or send a message.</p>
          <ul className="cdirect">
            <li><span>Phone</span><a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a></li>
            <li><span>WhatsApp</span><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="cwa"><WhatsAppIcon />Chat on WhatsApp</a></li>
            <li><span>Email</span><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
          </ul>
        </div>
        <div className="csec-form"><InquiryForm variant="general" /></div>
      </section>
    </main>
  );
}
