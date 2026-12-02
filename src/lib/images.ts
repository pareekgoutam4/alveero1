import fs from "node:fs";
import path from "node:path";
import { imageSize } from "image-size";

const PUBLIC = path.join(process.cwd(), "public");
const EXTS = [".jpg", ".jpeg", ".png", ".webp", ".avif"];

export type Found = { src: string; width?: number; height?: number };

/** First existing file among the candidates (paths relative to /public, extension optional; bare name -> img/<name>). */
export function findImage(cands: string | string[]): Found | null {
  for (const c of Array.isArray(cands) ? cands : [cands]) {
    const b = c.includes("/") || c.includes(".") ? c : `img/${c}`;
    const ext = path.extname(b).toLowerCase();
    const stem = EXTS.includes(ext) ? b.slice(0, -ext.length) : b;
    const tries = [...(EXTS.includes(ext) ? [b] : []), ...EXTS.map((e) => stem + e)];
    for (const t of tries) {
      const full = path.join(PUBLIC, t);
      if (fs.existsSync(full) && fs.statSync(full).isFile()) {
        let width: number | undefined, height: number | undefined;
        try {
          const d = imageSize(new Uint8Array(fs.readFileSync(full)));
          width = d.width; height = d.height;
        } catch {}
        return { src: "/" + t, width, height };
      }
    }
  }
  return null;
}
