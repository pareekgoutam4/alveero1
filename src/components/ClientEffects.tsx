"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** Light fade-in on view. Native scroll only: no wheel handlers, no parallax, no pinned sections. */
export default function ClientEffects() {
  const pathname = usePathname();
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".rv:not(.in)"));
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (!("IntersectionObserver" in window) || reduce) { els.forEach((el) => el.classList.add("in")); return; }
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.05 });
    els.forEach((el) => io.observe(el));
    const t = setTimeout(() => els.forEach((el) => el.classList.add("in")), 4000); // never leave content hidden
    return () => { io.disconnect(); clearTimeout(t); };
  }, [pathname]);
  return null;
}
