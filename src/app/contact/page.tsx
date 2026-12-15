import type { Metadata } from "next";
import Crumbs from "@/components/Crumbs";
import InquiryForm from "@/components/InquiryForm";
import { WhatsAppIcon } from "@/components/FloatingActions";
import { MailIcon, PhoneIcon, PinIcon } from "@/components/Icons";
import { CONTACT, whatsappUrl } from "@/lib/site-config";

const description = "Get a free quote, plan a visit to the Alveero Experience Center, or send a general inquiry about windows, partitions, sliding & folding systems and shower cubicles.";
export const metadata: Metadata = {
  title: "Contact & Inquiry | Alveero", description, alternates: { canonical: "/contact/" },
  openGraph: { type: "website", siteName: "Alveero", title: "Contact & Inquiry | Alveero", description, url: "/contact/" },
};

export default function ContactPage() {
  return (
    <main id="main" className="contact-page">
      <Crumbs items={[["Contact", null]]} />
      <section className="wrap cat-head">
        <div><h1 className="display">Let’s talk.</h1></div>
        <div>
          <p className="cat-intro">Tell us about your space. Choose what you need below: a free quote, an Experience Center visit or a quick question.</p>
          <nav className="cjump" aria-label="Contact options">
            <a href="#quote"><span>01</span>Get a Free Quote</a>
            <a href="#experience-center"><span>02</span>Visit Our Experience Center</a>
            <a href="#general"><span>03</span>General Inquiry</a>
          </nav>
        </div>
      </section>

      <section className="wrap csec" id="quote" aria-labelledby="quote-h">
        <div className="csec-side">
          <h2 className="h2" id="quote-h">Get a free quote.</h2>
          <p className="muted">Share your product, city and requirements, such as opening sizes, number of windows or doors, site stage. Our team will come back with suitable systems and pricing.</p>
          <ul className="csteps">
            <li><b>1</b>Send your requirements</li>
            <li><b>2</b>We call to understand the space</li>
            <li><b>3</b>You receive options and a quote</li>
          </ul>
        </div>
        <div className="csec-form"><InquiryForm variant="quote" readUrlProduct /></div>
      </section>

      <section className="wrap csec" id="experience-center" aria-labelledby="experience-center-h">
        <div className="csec-side">
          <h2 className="h2" id="experience-center-h">Visit our Experience Center.</h2>
          <p className="muted">See the systems, glass and finishes in person. Book a slot and we will confirm your visit.</p>
          <address className="caddr">
            <span className="cl">{CONTACT.experienceCenterName}</span>
            <span className="ci-line" style={{ alignItems: "flex-start" }}><PinIcon /><span>{CONTACT.address}</span></span>
            <span className="ci-line"><PhoneIcon /><a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a></span>
            <span className="ci-line"><MailIcon /><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></span>
          </address>
        </div>
        <div className="csec-form"><InquiryForm variant="visit" /></div>
      </section>

      <section className="wrap csec" id="general" aria-labelledby="general-h">
        <div className="csec-side">
          <h2 className="h2" id="general-h">General inquiry.</h2>
          <p className="muted">Questions about products, dealership or anything else, reach us directly or send a message.</p>
          <ul className="cdirect">
            <li><span>Phone</span><a className="ci-line" href={CONTACT.phoneHref}><PhoneIcon />{CONTACT.phoneDisplay}</a></li>
            <li><span>WhatsApp</span><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="cwa"><WhatsAppIcon />Chat on WhatsApp</a></li>
            <li><span>Email</span><a className="ci-line" href={`mailto:${CONTACT.email}`}><MailIcon />{CONTACT.email}</a></li>
          </ul>
        </div>
        <div className="csec-form"><InquiryForm variant="general" /></div>
      </section>
    </main>
  );
}
