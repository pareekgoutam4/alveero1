import Link from "next/link";
import type { Metadata } from "next";
import { Arrow } from "@/components/Icons";

export const metadata: Metadata = { title: "Page not found — Alveero", description: "This page could not be found." };

export default function NotFound() {
  return (
    <main id="main" className="nf wrap">
      <div className="kicker">(404)</div>
      <h1 className="display">Page not found.</h1>
      <p className="cat-intro">The page you are looking for has moved or does not exist.</p>
      <Link className="btn" href="/products/"><span className="pill">See all products</span><span className="circ"><Arrow /></span></Link>
    </main>
  );
}
