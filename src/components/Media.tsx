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
  eager?: boolean;
  style?: React.CSSProperties;
};

/** The one image / placeholder component. Reads files from /public (see public/img/products/README.md). */
export default function Media({ cands, alt, cls = "", tone, frame, label, fit = "natural", eager = false, style }: Props) {
  const f = findImage(cands);
  const data = { "data-tone": tone || undefined, "data-frame": frame || undefined };
  if (f) {
    return (
      <div className={`media has-img ${fit === "contain" ? "fit-contain " : ""}${cls}`} {...data} style={style}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={f.src} alt={alt} width={f.width} height={f.height}
          {...(eager ? { fetchPriority: "high" as const } : { loading: "lazy" as const, decoding: "async" as const })} />
      </div>
    );
  }
  return (
    <div className={`media ph ${cls}`} {...data} role="img" aria-label={`${alt} — image to be supplied`} style={style}>
      <span className="slot">Image · {label || alt}</span>
    </div>
  );
}

/** Home / category image slot defined in lib/content.ts (IMAGES). */
export function Slot({ k, alt, label, ...rest }: Omit<Props, "cands"> & { k: string }) {
  return <Media cands={IMAGES[k]} alt={alt} label={label ?? k.replace(/_/g, " ")} {...rest} />;
}
