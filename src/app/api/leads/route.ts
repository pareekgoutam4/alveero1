import { NextResponse } from "next/server";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { CUSTOMER_TYPES, FORM_TYPES, PRODUCT_OPTIONS, type FormType } from "@/lib/site-config";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** One lead, exactly in the column order of the Google Sheet (see scripts/google-apps-script.js). */
export type Lead = {
  ref: string;
  timestamp: string; // IST
  formType: FormType;
  name: string;
  phone: string;
  email: string;
  product: string;
  customerType: string;
  city: string;
  requirements: string;
  preferredDate: string;
  preferredTime: string;
  sourcePage: string;
};

const clip = (v: unknown, n = 200) => (typeof v === "string" ? v.trim().replace(/\s+\n/g, "\n").slice(0, n) : "");

function istNow() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false,
  }).formatToParts(new Date());
  const g = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return { stamp: `${g("day")}/${g("month")}/${g("year")} ${g("hour")}:${g("minute")}:${g("second")} IST`, ymd: `${g("year")}${g("month")}${g("day")}` };
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 }); }

  // honeypot: bots fill the hidden "website" field, pretend success, store nothing
  if (clip(body.website)) return NextResponse.json({ ok: true, ref: "ALV-OK" });

  const formType = (FORM_TYPES as string[]).includes(clip(body.formType)) ? (clip(body.formType) as FormType) : "General Inquiry";
  const name = clip(body.name, 100);
  const phone = clip(body.phone, 30);
  const email = clip(body.email, 120);
  const city = clip(body.city, 80);
  const customerType = clip(body.customerType, 60);
  const productCat = clip(body.product, 60);
  const productName = clip(body.productName, 60);
  const errors: string[] = [];
  if (!name) errors.push("name");
  if (phone.replace(/\D/g, "").length < 10) errors.push("phone");
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push("email");
  if (!city) errors.push("city");
  if (!CUSTOMER_TYPES.includes(customerType)) errors.push("customer type");
  if (productCat && !PRODUCT_OPTIONS.some((o) => o.label === productCat)) errors.push("product");
  if (formType === "Experience Center Visit" && !clip(body.preferredDate, 20)) errors.push("preferred date");
  if (errors.length) return NextResponse.json({ ok: false, error: `Please check: ${errors.join(", ")}.` }, { status: 422 });

  const { stamp, ymd } = istNow();
  const lead: Lead = {
    ref: `ALV-${ymd.slice(2)}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`,
    timestamp: stamp,
    formType, name, phone, email,
    product: productName ? `${productName}${productCat ? ` (${productCat})` : ""}` : productCat,
    customerType, city,
    requirements: clip(body.requirements, 2000),
    preferredDate: clip(body.preferredDate, 20),
    preferredTime: clip(body.preferredTime, 40),
    sourcePage: clip(body.sourcePage, 300) || (req.headers.get("referer") ?? ""),
  };

  const hook = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  if (hook) {
    try {
      const r = await fetch(hook, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(lead), redirect: "follow", cache: "no-store" });
      const txt = await r.text();
      if (!r.ok || /"ok"\s*:\s*false/.test(txt)) throw new Error(`Sheet webhook ${r.status}: ${txt.slice(0, 200)}`);
      return NextResponse.json({ ok: true, ref: lead.ref });
    } catch (e) {
      console.error("[leads] Google Sheets webhook failed", e, lead);
      return NextResponse.json({ ok: false, error: "We could not send your request right now." }, { status: 502 });
    }
  }

  // Not configured yet: in development save locally so forms can be tested end-to-end.
  if (process.env.NODE_ENV !== "production") {
    const dir = path.join(process.cwd(), ".leads");
    await mkdir(dir, { recursive: true });
    await appendFile(path.join(dir, "leads.jsonl"), JSON.stringify(lead) + "\n", "utf8");
    console.info(`[leads] GOOGLE_SHEETS_WEBHOOK_URL not set, saved ${lead.ref} to .leads/leads.jsonl`);
    return NextResponse.json({ ok: true, ref: lead.ref, stored: "local" });
  }
  console.error("[leads] GOOGLE_SHEETS_WEBHOOK_URL is not set, lead not stored", lead);
  return NextResponse.json({ ok: false, error: "Online form is being set up." }, { status: 503 });
}
