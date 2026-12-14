"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

export type MenuGroup = {
  slug: string;
  name: string;
  num: number;
  items: { slug: string; name: string; code: string | null }[];
};

const DESKTOP_HOVER = "(min-width: 681px) and (hover: hover)";
const DESKTOP = "(min-width: 681px)";

function Chevron() {
  return (
    <svg className="chev" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M2.5 4.5 6 8l3.5-3.5" />
    </svg>
  );
}

export default function Nav({ groups }: { groups: MenuGroup[] }) {
  // balance the mega-menu: greedily put each category in the currently shortest of 3 columns (data-driven, keeps columns evenly filled)
  const stacks = (() => {
    const cols: { h: number; items: MenuGroup[] }[] = [0, 1, 2].map(() => ({ h: 0, items: [] }));
    for (const g of groups) {
      const c = cols.reduce((m, x) => (x.h < m.h ? x : m), cols[0]);
      c.items.push(g);
      c.h += 1.6 + Math.max(g.items.length, 1) + 0.6;
    }
    return cols.map((c) => c.items);
  })();

  const pathname = usePathname();
  const [open, setOpen] = useState(false); // mobile menu
  const [dd, setDd] = useState(false); // Products dropdown (desktop) / accordion (mobile)
  const wrap = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const byHover = useRef(false);

  const clear = () => { if (timer.current) { clearTimeout(timer.current); timer.current = null; } };
  const closeAll = useCallback(() => { clear(); setOpen(false); setDd(false); }, []);

  // route change closes everything
  useEffect(() => { closeAll(); }, [pathname, closeAll]);

  // scroll lock while the mobile menu is open
  useEffect(() => {
    document.documentElement.classList.toggle("nav-locked", open);
    return () => document.documentElement.classList.remove("nav-locked");
  }, [open]);

  // Esc, outside click, resize
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const hadDd = dd;
      closeAll();
      if (hadDd) btn.current?.focus();
    };
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (dd && wrap.current && !wrap.current.contains(t) && window.matchMedia(DESKTOP).matches) setDd(false);
    };
    const onResize = () => { if (window.matchMedia(DESKTOP).matches) setOpen(false); };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
      window.removeEventListener("resize", onResize);
    };
  }, [dd, closeAll]);

  const enter = () => {
    if (!window.matchMedia(DESKTOP_HOVER).matches) return;
    clear();
    timer.current = setTimeout(() => { byHover.current = true; setDd(true); }, 90); // hover intent
  };
  const leave = () => {
    if (!window.matchMedia(DESKTOP_HOVER).matches) return;
    clear();
    if (byHover.current) timer.current = setTimeout(() => setDd(false), 240);
  };
  const toggle = () => { clear(); byHover.current = false; setDd((d) => !d); };
  const onBlur = (e: React.FocusEvent) => {
    if (!window.matchMedia(DESKTOP).matches) return;
    if (!wrap.current?.contains(e.relatedTarget as Node | null)) setDd(false);
  };
  const onBtnKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault(); byHover.current = false; setDd(true);
      setTimeout(() => wrap.current?.querySelector<HTMLAnchorElement>(".dd a")?.focus(), 30);
    }
  };

  const sectionActive = pathname.startsWith("/products") || pathname.startsWith("/collections");
  const cur = (p: string) => (pathname === p || pathname === p + "/" ? ("page" as const) : undefined);

  return (
    <>
      <div className={`nav-scrim${open ? " open" : ""}`} onClick={closeAll} aria-hidden="true" />
      <nav className={`nav${open ? " open" : ""}`} aria-label="Main">
        <Link className="brand" href="/" onClick={closeAll}>
          <Image className="brand-logo" src="/img/alveero-mark.png" unoptimized alt="Alveero" width={126} height={21} priority />
        </Link>
        <div className="links" id="menu">
          <div className={`has-dd${dd ? " dd-open" : ""}`} ref={wrap} onMouseEnter={enter} onMouseLeave={leave} onBlur={onBlur}>
            <button ref={btn} type="button" className={`dd-btn${sectionActive ? " on" : ""}`} aria-expanded={dd} aria-controls="products-menu" aria-haspopup="true"
              onClick={toggle} onKeyDown={onBtnKey}>
              Products <Chevron />
            </button>
            <div className="dd" id="products-menu" role="group" aria-label="Products">
              <div className="dd-inner">
              <div className="dd-top">
                <span>Products</span>
                <Link href="/products/" onClick={closeAll}>All products <span aria-hidden="true">→</span></Link>
              </div>
              <div className="dd-grid">
                {stacks.map((col, ci) => (
                  <div className="dd-stack" key={ci}>
                    {col.map((g) => (
                      <div className="dd-col" key={g.slug} style={{ order: g.num }}>
                        <Link className="dd-h" href={`/collections/${g.slug}/`} onClick={closeAll}><span>{String(g.num).padStart(2, "0")}</span>{g.name}</Link>
                        {g.items.length ? (
                          <ul>
                            {g.items.map((p) => (
                              <li key={p.slug}>
                                <Link href={`/products/${p.slug}/`} aria-current={cur(`/products/${p.slug}`)} onClick={closeAll}>
                                  <span>{p.name}</span>{p.code && <em>{p.code}</em>}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p className="dd-soon">Details to follow</p>
                        )}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
              </div>
            </div>
          </div>
          <Link href="/about/" aria-current={cur("/about")} onClick={closeAll}>About</Link>
          <Link href="/#spaces" onClick={closeAll}>Spaces</Link>
          <Link href="/#why" onClick={closeAll}>Why Alveero</Link>
          <Link href="/contact/" aria-current={cur("/contact")} onClick={closeAll}>Contact</Link>
        </div>
        <Link className="nav-cta" href="/contact/" onClick={closeAll}>Inquire</Link>
        <button className="burger" type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="menu"
          onClick={() => { setOpen((o) => !o); setDd(false); }}>
          <i />
        </button>
      </nav>
    </>
  );
}
