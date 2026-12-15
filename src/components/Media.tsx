import Image from "next/image";
import { findImage } from "@/lib/images";
import { IMAGES } from "@/lib/content";

type Props = {
  cands: string | string[];
  alt: string;
  cls?: string;
  tone?: string;
  frame?: string;
  label?: string;
  /** natural = image shown whole at its own proportions; contain = fixed-ratio box, image shown whole inside (never cropped) */
  fit?: "natural" | "contain";
  /** above-the-fold only: preloads the image (next/image priority) */
  eager?: boolean;
  /** responsive sizes hint for next/image (which width to download) */
  sizes?: string;
  /** serve the source file as-is (already-optimised WebP), skipping on-demand optimisation */
  unoptimized?: boolean;
  style?: React.CSSProperties;
};

const DEFAULT_SIZES = {
  contain: "(max-width: 600px) 100vw, (max-width: 1024px) 50vw, 34vw",
  natural: "(max-width: 820px) 100vw, 70vw",
};

/** The one image / placeholder component. Reads files from /public and serves them through next/image (resized, AVIF/WebP, lazy). */
export default function Media({ cands, alt, cls = "", tone, frame, fit = "natural", eager = false, sizes, unoptimized = false, style }: Props) {
  const f = findImage(cands);
  const data = { "data-tone": tone || undefined, "data-frame": frame || undefined };
  if (f) {
    const sz = sizes ?? DEFAULT_SIZES[fit];
    const loading = eager ? { priority: true } : { loading: "lazy" as const };
    return (
      <div className={`media has-img ${fit === "contain" ? "fit-contain " : ""}${cls}`} {...data} style={style}>
        {fit === "contain" || !f.width || !f.height ? (
          <Image src={f.src} alt={alt} fill sizes={sz} unoptimized={unoptimized} {...loading} />
        ) : (
          <Image src={f.src} alt={alt} width={f.width} height={f.height} sizes={sz} unoptimized={unoptimized} {...loading} />
        )}
      </div>
    );
  }
  return (
    <div className={`media ph ${cls}`} {...data} role="img" aria-label={`${alt}, image to be supplied`} style={style}>
      <span className="slot">Put image here</span>
    </div>
  );
}

/** Home / category image slot defined in lib/content.ts (IMAGES). */
export function Slot({ k, alt, label, ...rest }: Omit<Props, "cands"> & { k: string }) {
  return <Media cands={IMAGES[k]} alt={alt} label={label ?? k.replace(/_/g, " ")} {...rest} />;
}
