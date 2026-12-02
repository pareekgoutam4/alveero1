import Link from "next/link";
import { Arrow } from "./Icons";

export default function CtaBand({ title = "Planning a space?", sub = "Let’s frame it together.", href = "/contact/", label = "Talk to us" }: { title?: string; sub?: string; href?: string; label?: string }) {
  return (
    <section className="cta-band">
      <div className="wrap in">
        <h2 className="h2">{title} <span>{sub}</span></h2>
        <Link className="btn inv" href={href}><span className="pill">{label}</span><span className="circ"><Arrow /></span></Link>
      </div>
    </section>
  );
}
