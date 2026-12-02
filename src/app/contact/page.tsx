import type { Metadata } from "next";
import Crumbs from "@/components/Crumbs";
import EnquiryForm, { type Group } from "@/components/EnquiryForm";
import { CATEGORIES, SITE } from "@/lib/content";
import { inCategory } from "@/lib/products";

const description = "Send an enquiry to Alveero about windows, partitions, sliding and folding systems, shower cubicles, railings or doors.";
export const metadata: Metadata = {
  title: "Contact & Enquiry — Alveero", description, alternates: { canonical: "/contact/" },
  openGraph: { type: "website", siteName: "Alveero", title: "Contact & Enquiry — Alveero", description, url: "/contact/" },
};

export default function ContactPage() {
  const groups: Group[] = CATEGORIES.filter((c) => inCategory(c.slug).length).map((c) => ({
    label: c.name,
    options: inCategory(c.slug).map((p) => ({ value: p.slug, text: `${p.name}${p.code ? ` (${p.code})` : ""}` })),
  }));
  groups.push({ label: "Other", options: [{ value: "railings", text: "Railings" }, { value: "doors", text: "Doors" }, { value: "other", text: "Something else" }] });
  return (
    <main id="main">
      <Crumbs items={[["Contact", null]]} />
      <section className="wrap cat-head">
        <div><div className="kicker">(Contact)</div><h1 className="display">Let’s talk.</h1></div>
        <div><p className="cat-intro">Tell us about your space and the system you are considering. We will come back with the details.</p></div>
      </section>
      <section className="wrap contact">
        <EnquiryForm email={SITE.email} groups={groups} />
        <aside className="cinfo">
          <h2 className="h3">Contact details{SITE.contactIsPlaceholder && <> <span className="ph-note dark">placeholder — to confirm</span></>}</h2>
          <ul>
            <li><span>Phone</span><a href={`tel:${SITE.phone.replace(/ /g, "")}`}>{SITE.phone}</a></li>
            <li><span>Email</span><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
            <li><span>Address</span>{SITE.address}</li>
          </ul>
        </aside>
      </section>
    </main>
  );
}
