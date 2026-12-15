"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import InquiryForm from "./InquiryForm";
import { whatsappUrl } from "@/lib/site-config";

export const QUOTE_EVENT = "alveero:open-quote";
export const VISIT_EVENT = "alveero:open-visit";
type ModalKind = "quote" | "visit";
/** Open the Free Quote pop-up from anywhere (optionally with a pre-selected category). */
export function openQuote(product?: string) {
  window.dispatchEvent(new CustomEvent(QUOTE_EVENT, { detail: { product } }));
}
/** Open the Plan a Visit pop-up (Experience Center visit request). */
export function openVisit() {
  window.dispatchEvent(new CustomEvent(VISIT_EVENT));
}

export function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15h-.01a8.23 8.23 0 0 1-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23a8.2 8.2 0 0 1 5.83 2.42 8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.7 8.23-8.23 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.13-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.42h-.48a.92.92 0 0 0-.66.31c-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.11-.22-.17-.47-.29Z" />
    </svg>
  );
}

export default function FloatingActions() {
  const [open, setOpen] = useState(false);
  const [kind, setKind] = useState<ModalKind>("quote");
  const [product, setProduct] = useState("");
  const [k, setK] = useState(0); // fresh form each time it opens
  const dialog = useRef<HTMLDivElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const pathname = usePathname();

  const show = useCallback((p?: string, knd: ModalKind = "quote") => {
    lastFocus.current = document.activeElement as HTMLElement | null;
    setKind(knd); setProduct(p ?? ""); setK((n) => n + 1); setOpen(true);
  }, []);
  const close = useCallback(() => { setOpen(false); setTimeout(() => lastFocus.current?.focus(), 0); }, []);

  useEffect(() => {
    const on = (e: Event) => show((e as CustomEvent<{ product?: string }>).detail?.product, "quote");
    const onVisit = () => show("", "visit");
    window.addEventListener(QUOTE_EVENT, on);
    window.addEventListener(VISIT_EVENT, onVisit);
    return () => { window.removeEventListener(QUOTE_EVENT, on); window.removeEventListener(VISIT_EVENT, onVisit); };
  }, [show]);

  useEffect(() => { setOpen(false); }, [pathname]);

  useEffect(() => {
    document.documentElement.classList.toggle("modal-locked", open);
    if (!open) return;
    const t = setTimeout(() => dialog.current?.querySelector<HTMLElement>("input,select,textarea,button")?.focus(), 40);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.preventDefault(); close(); return; }
      if (e.key !== "Tab" || !dialog.current) return; // keep focus inside the dialog
      const els = Array.from(dialog.current.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),input:not([tabindex="-1"]),select,textarea'));
      if (!els.length) return;
      const first = els[0], last = els[els.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => { clearTimeout(t); document.removeEventListener("keydown", onKey); document.documentElement.classList.remove("modal-locked"); };
  }, [open, close]);

  return (
    <>
      <div className="fab" aria-label="Quick contact">
        <button type="button" className="fab-quote" onClick={() => show("", "quote")} aria-haspopup="dialog">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M7 3.5h7l4 4V20a.5.5 0 0 1-.5.5h-10A.5.5 0 0 1 7 20V3.5Z" /><path d="M14 3.5v4h4M10 12h5M10 15.5h5" /></svg>
          <span><span className="fab-long">Get a </span>Free Quote</span>
        </button>
        <a className="fab-wa" href={whatsappUrl()} target="_blank" rel="noopener noreferrer" aria-label="Chat with Alveero on WhatsApp">
          <WhatsAppIcon />
        </a>
      </div>
      {open && (
        <div className="qm" onMouseDown={(e) => { if (e.target === e.currentTarget) close(); }}>
          <div className="qm-box" role="dialog" aria-modal="true" aria-labelledby="qm-title" ref={dialog}>
            <div className="qm-head">
              <div>
                <h2 id="qm-title" className="h3">{kind === "visit" ? "Plan a visit" : "Get a free quote"}</h2>
                <p className="muted">{kind === "visit"
                  ? "Pick a preferred date and time. Our team will call or WhatsApp you to confirm your Experience Center visit."
                  : "Share a few details about your space. Our team will get back to you with options and pricing."}</p>
              </div>
              <button type="button" className="qm-x" onClick={close} aria-label={kind === "visit" ? "Close visit form" : "Close quote form"}>
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13" /></svg>
              </button>
            </div>
            <InquiryForm key={`${kind}-${k}`} variant={kind === "visit" ? "visit" : "quote"} defaultProduct={product} />
          </div>
        </div>
      )}
    </>
  );
}

/** Button that opens the Free Quote pop-up (for use inside server components). */
export function QuoteButton({ label = "Get a free quote", product, cls = "btn", inv = false, arrow = true }: { label?: string; product?: string; cls?: string; inv?: boolean; arrow?: boolean }) {
  return (
    <button type="button" className={`${cls}${inv ? " inv" : ""} btn-reset`} onClick={() => openQuote(product)} aria-haspopup="dialog">
      <span className="pill">{label}</span>
      {arrow && <span className="circ"><svg className="arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><path d="M4 12L12 4M5.5 4H12v6.5" /></svg></span>}
    </button>
  );
}

/** Single text button that opens the Plan a Visit pop-up. */
export function VisitButton({ label = "Plan a visit", cls = "btn" }: { label?: string; cls?: string }) {
  return (
    <button type="button" className={`${cls} btn-reset`} onClick={() => openVisit()} aria-haspopup="dialog">
      <span className="pill">{label}</span>
    </button>
  );
}
