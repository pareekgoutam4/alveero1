"use client";
import { useEffect, useState } from "react";
import { Arrow } from "./Icons";

export type Group = { label: string; options: { value: string; text: string }[] };

export default function EnquiryForm({ email, groups }: { email: string; groups: Group[] }) {
  const [product, setProduct] = useState("");
  const [bad, setBad] = useState({ name: false, contact: false });
  const [note, setNote] = useState("This opens your email app with the details filled in.");

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("product");
    if (q) setProduct(q);
  }, []);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = e.currentTarget;
    const name = (f.elements.namedItem("name") as HTMLInputElement).value.trim();
    const contact = (f.elements.namedItem("contact") as HTMLInputElement).value.trim();
    const msg = (f.elements.namedItem("msg") as HTMLTextAreaElement).value.trim();
    const b = { name: !name, contact: !contact };
    setBad(b);
    if (b.name || b.contact) { setNote("Please add your name and a phone number or email."); return; }
    const sel = f.elements.namedItem("product") as HTMLSelectElement;
    const prod = sel.value ? sel.options[sel.selectedIndex].text : "General enquiry";
    const body = `Name: ${name}\nPhone / email: ${contact}\nProduct: ${prod}\n\n${msg}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent("Alveero enquiry — " + prod)}&body=${encodeURIComponent(body)}`;
    setNote(`Opening your email app… if nothing opens, write to ${email}.`);
  }

  return (
    <form className="enq" id="enquire" onSubmit={onSubmit} noValidate>
      <div className={`f${bad.name ? " bad" : ""}`}><label htmlFor="f-name">Name</label><input id="f-name" name="name" autoComplete="name" required /></div>
      <div className={`f${bad.contact ? " bad" : ""}`}><label htmlFor="f-contact">Phone or email</label><input id="f-contact" name="contact" autoComplete="email" required /></div>
      <div className="f full">
        <label htmlFor="f-product">Product</label>
        <select id="f-product" name="product" value={product} onChange={(e) => setProduct(e.target.value)}>
          <option value="">Select a product (optional)</option>
          {groups.map((g) => (
            <optgroup key={g.label} label={g.label}>
              {g.options.map((o) => (<option key={o.value} value={o.value}>{o.text}</option>))}
            </optgroup>
          ))}
        </select>
      </div>
      <div className="f full"><label htmlFor="f-msg">Your message</label><textarea id="f-msg" name="msg" rows={5} placeholder="Opening size, project type, quantity…" /></div>
      <button className="btn" type="submit"><span className="pill">Send enquiry</span><span className="circ"><Arrow /></span></button>
      <p className="note full" id="f-note" role="status">{note}</p>
    </form>
  );
}
