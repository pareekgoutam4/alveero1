"use client";
import { useEffect, useId, useState } from "react";
import { Arrow } from "./Icons";
import { CONTACT, CUSTOMER_TYPES, PRODUCT_OPTIONS, TIME_SLOTS, productLabel, whatsappUrl, type FormType } from "@/lib/site-config";

type Variant = "quote" | "showroom" | "general" | "product";

const FORM_TYPE: Record<Variant, FormType> = {
  quote: "Free Quote", showroom: "Showroom Visit", general: "General Inquiry", product: "Product Inquiry",
};
const SUBMIT: Record<Variant, string> = {
  quote: "Get my free quote", showroom: "Request a showroom visit", general: "Send inquiry", product: "Send inquiry",
};

type Done = { ref: string; name: string; formType: FormType; product: string; city: string; date?: string; time?: string };

export default function InquiryForm({ variant = "quote", defaultProduct = "", productName = "", readUrlProduct = false, onDone }: {
  variant?: Variant;
  /** pre-selected category value (see PRODUCT_OPTIONS) */
  defaultProduct?: string;
  /** product page name, saved with the lead */
  productName?: string;
  /** read ?product=<category> from the URL (Contact page) */
  readUrlProduct?: boolean;
  onDone?: () => void;
}) {
  const uid = useId().replace(/:/g, "");
  const id = (k: string) => `${variant}-${k}-${uid}`;
  const [product, setProduct] = useState(defaultProduct);
  const [bad, setBad] = useState<Record<string, boolean>>({});
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [done, setDone] = useState<Done | null>(null);
  const [minDate, setMinDate] = useState<string>();

  useEffect(() => {
    setMinDate(new Date().toISOString().slice(0, 10));
    if (!readUrlProduct) return;
    const q = new URLSearchParams(window.location.search).get("product");
    if (q && PRODUCT_OPTIONS.some((o) => o.value === q)) setProduct(q);
  }, [readUrlProduct]);

  const needsProduct = variant !== "general";

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const f = e.currentTarget;
    const v = (k: string) => ((f.elements.namedItem(k) as HTMLInputElement | null)?.value ?? "").trim();
    const phone = v("phone"), email = v("email");
    const b: Record<string, boolean> = {
      name: !v("name"),
      phone: phone.replace(/\D/g, "").length < 10,
      email: !!email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email),
      city: !v("city"),
      customerType: !v("customerType"),
      product: needsProduct && !product,
      date: variant === "showroom" && !v("date"),
    };
    setBad(b);
    if (Object.values(b).some(Boolean)) {
      setErr("Please fill in the highlighted fields.");
      (f.querySelector(".f.bad input, .f.bad select, .f.bad textarea") as HTMLElement | null)?.focus();
      return;
    }
    setErr(""); setBusy(true);
    const payload = {
      formType: FORM_TYPE[variant],
      name: v("name"), phone, email,
      product: product ? productLabel(product) : "",
      productName,
      customerType: v("customerType"), city: v("city"),
      requirements: v("requirements"),
      preferredDate: v("date"), preferredTime: v("time"),
      sourcePage: typeof window !== "undefined" ? window.location.pathname + window.location.search : "",
      website: v("website"), // honeypot
    };
    try {
      const res = await fetch("/api/leads/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const j = await res.json().catch(() => ({}));
      if (!res.ok || !j.ok) throw new Error(j.error || "Something went wrong.");
      setDone({ ref: j.ref, name: payload.name, formType: payload.formType, product: payload.productName || payload.product, city: payload.city, date: payload.preferredDate, time: payload.preferredTime });
      f.reset();
      onDone?.();
    } catch (x) {
      setErr(`${x instanceof Error ? x.message : "Something went wrong."} Please try again, or message us on WhatsApp.`);
    } finally { setBusy(false); }
  }

  if (done) {
    const first = done.name.split(" ")[0];
    return (
      <div className="lead-ok" role="status" aria-live="polite">
        <span className="ok-ic" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M5 12.5l4.2 4.2L19 7" /></svg>
        </span>
        <h3 className="h3">Thank you, {first}.</h3>
        <p>We have received your {done.formType.toLowerCase()} request. Our team will call or WhatsApp you shortly{done.formType === "Showroom Visit" ? " to confirm your visit" : ""}.</p>
        <dl className="ok-sum">
          <div><dt>Reference</dt><dd>{done.ref}</dd></div>
          {done.product && <div><dt>Interested in</dt><dd>{done.product}</dd></div>}
          {done.city && <div><dt>City</dt><dd>{done.city}</dd></div>}
          {done.date && <div><dt>Preferred visit</dt><dd>{done.date}{done.time ? ` · ${done.time}` : ""}</dd></div>}
        </dl>
        <p className="note">Need it urgently? Message us on WhatsApp with your reference.</p>
        <div className="ok-act">
          <a className="btn" href={whatsappUrl(`Hi Alveero, my inquiry reference is ${done.ref}.`)} target="_blank" rel="noopener noreferrer"><span className="pill">WhatsApp us</span><span className="circ"><Arrow /></span></a>
          <button type="button" className="ul-btn" onClick={() => setDone(null)}>Send another inquiry</button>
        </div>
      </div>
    );
  }

  const fcls = (k: string, full = false) => `f${full ? " full" : ""}${bad[k] ? " bad" : ""}`;
  return (
    <form className="enq" onSubmit={onSubmit} noValidate aria-label={FORM_TYPE[variant] + " form"}>
      <div className={fcls("name")}><label htmlFor={id("name")}>Name *</label><input id={id("name")} name="name" autoComplete="name" required /></div>
      <div className={fcls("phone")}><label htmlFor={id("phone")}>Phone / WhatsApp *</label><input id={id("phone")} name="phone" type="tel" inputMode="tel" autoComplete="tel" required placeholder="+91" /></div>
      <div className={fcls("email")}><label htmlFor={id("email")}>Email</label><input id={id("email")} name="email" type="email" autoComplete="email" placeholder="Optional — for your confirmation email" /></div>
      <div className={fcls("city")}><label htmlFor={id("city")}>City *</label><input id={id("city")} name="city" autoComplete="address-level2" required /></div>
      {needsProduct && (
        <div className={fcls("product")}>
          <label htmlFor={id("product")}>Interested product *</label>
          <select id={id("product")} name="product" value={product} onChange={(e) => setProduct(e.target.value)} required>
            <option value="">Select a category</option>
            {PRODUCT_OPTIONS.map((o) => (<option key={o.value} value={o.value}>{o.label}</option>))}
          </select>
        </div>
      )}
      <div className={fcls("customerType", !needsProduct)}>
        <label htmlFor={id("ctype")}>I am a *</label>
        <select id={id("ctype")} name="customerType" defaultValue="" required>
          <option value="" disabled>Select one</option>
          {CUSTOMER_TYPES.map((t) => (<option key={t} value={t}>{t}</option>))}
        </select>
      </div>
      {variant === "showroom" && (
        <>
          <div className={fcls("date")}><label htmlFor={id("date")}>Preferred date *</label><input id={id("date")} name="date" type="date" min={minDate} required /></div>
          <div className="f">
            <label htmlFor={id("time")}>Preferred time slot</label>
            <select id={id("time")} name="time" defaultValue="">
              <option value="">Any time</option>
              {TIME_SLOTS.map((t) => (<option key={t} value={t}>{t}</option>))}
            </select>
          </div>
        </>
      )}
      <div className="f full">
        <label htmlFor={id("req")}>{variant === "showroom" ? "Notes" : variant === "general" ? "Your message" : "Project requirements"}</label>
        <textarea id={id("req")} name="requirements" rows={4}
          placeholder={variant === "showroom" ? "What would you like to see? Number of people visiting…" : variant === "general" ? "How can we help?" : "Opening sizes, number of windows/doors, site stage, timeline…"} />
      </div>
      <div className="hp" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="enq-foot full">
        <button className="btn" type="submit" disabled={busy}><span className="pill">{busy ? "Sending…" : SUBMIT[variant]}</span><span className="circ"><Arrow /></span></button>
        <p className="note" role="status">{err || <>Our team will get back to you shortly. Prefer to talk? Call <a className="ul" href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>.</>}</p>
      </div>
    </form>
  );
}
