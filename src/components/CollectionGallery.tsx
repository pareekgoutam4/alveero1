import type { Category } from "@/lib/content";
import { Slot } from "@/components/Media";

export default function CollectionGallery({ category: c, productGrid = false }: { category: Category; productGrid?: boolean }) {
  if (!c.gallery) return null;
  return (
    <div className={productGrid ? "pgrid" : "gal"}>
      {Array.from({ length: c.gallery }, (_, n) => n + 1).map((n) => (
        <div className={productGrid ? "pcard rv" : "rv"} key={n}>
          <Slot k={`${c.slug}_${n}`} alt={`${c.name} image ${n}`}
            cls={productGrid ? "pc-media" : "gal-media"} tone="stone" frame="grid"
            label={`${c.name} image ${n} (full page)`} fit="contain"
            sizes={productGrid ? "(max-width: 600px) 100vw, (max-width: 1024px) 50vw, 34vw" : undefined} />
        </div>
      ))}
    </div>
  );
}
