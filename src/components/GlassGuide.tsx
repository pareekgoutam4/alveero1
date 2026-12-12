import { QuoteButton } from "./FloatingActions";

type Glass = {
  key: string;
  name: string;
  short: string;
  summary: string;
  meters: [string, number][]; // Safety, Acoustic, Thermal, Light — 1 to 4, general glass properties
  best: string[];
  offered: string;
};

const GLASS: Glass[] = [
  {
    key: "toughened", name: "Toughened Glass", short: "Single tempered pane",
    summary: "Heat-treated to be several times stronger than ordinary glass. If it ever breaks, it crumbles into small blunt pieces instead of sharp shards.",
    meters: [["Safety", 3], ["Acoustic", 1], ["Thermal", 1], ["Natural light", 4]],
    best: ["Living rooms", "Bedrooms", "Balconies", "Everyday windows"],
    offered: "Sliding window series",
  },
  {
    key: "dgu", name: "DGU — Double Glazed Unit", short: "Two panes + sealed air gap",
    summary: "Two panes of glass with a sealed gap between them. The gap slows heat and sound, so rooms stay cooler and quieter.",
    meters: [["Safety", 2], ["Acoustic", 3], ["Thermal", 4], ["Natural light", 3]],
    best: ["Bedrooms", "Street-facing rooms", "Air-conditioned spaces", "Offices"],
    offered: "Sliding window series",
  },
  {
    key: "laminated", name: "Laminated Glass", short: "Two layers bonded with PVB",
    summary: "Two layers of glass bonded with a clear interlayer. If cracked, the pieces stay stuck to the layer — the pane holds in place.",
    meters: [["Safety", 4], ["Acoustic", 3], ["Thermal", 2], ["Natural light", 3]],
    best: ["Partitions", "Shower cubicles", "Tall openings", "Homes with children"],
    offered: "Windows, partitions, sliding & shower systems (e.g. 8.52, 10.52, 12.52 mm)",
  },
  {
    key: "clear", name: "Clear Float Glass", short: "Crystal-clear single pane",
    summary: "Plain, flat, highly transparent glass for the clearest possible view — simple and light, where extra strength or insulation is not needed.",
    meters: [["Safety", 1], ["Acoustic", 1], ["Thermal", 1], ["Natural light", 4]],
    best: ["Internal partitions", "Cabins", "Display areas", "Low-traffic spaces"],
    offered: "Partition, sliding, folding & shower systems",
  },
];

/** Minimal architectural cross-sections (aluminium frame + glass build-up), black / grey only. */
function Section({ k }: { k: string }) {
  const frame = (x: number, w: number) => <rect x={x} y={14} width={w} height={92} rx={2} fill="#111010" />;
  const pane = (x: number, w: number, fill = "url(#gl)") => <rect x={x} y={22} width={w} height={76} fill={fill} stroke="#111010" strokeWidth={1} />;
  return (
    <svg viewBox="0 0 160 120" className="gx-svg" role="img" aria-label={`Cross-section of ${k} glass`}>
      <defs>
        <linearGradient id="gl" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#d9d9d9" /></linearGradient>
        <pattern id="hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="5" stroke="#8a8a8a" strokeWidth="1" /></pattern>
      </defs>
      {k === "toughened" && (<>
        {frame(56, 10)}{frame(94, 10)}{pane(66, 28)}
        <path d="M72 40l6 6-6 6M88 64l-6 6 6 6" stroke="#8a8a8a" strokeWidth="1.2" fill="none" />
        <text x="80" y="116" textAnchor="middle" className="gx-t">heat-strengthened pane</text>
      </>)}
      {k === "dgu" && (<>
        {frame(40, 10)}{frame(110, 10)}{pane(50, 14)}{pane(96, 14)}
        <rect x={64} y={22} width={32} height={76} fill="#f4f4f4" />
        <rect x={64} y={22} width={32} height={8} fill="url(#hatch)" /><rect x={64} y={90} width={32} height={8} fill="url(#hatch)" />
        <path d="M70 60h20" stroke="#8a8a8a" strokeDasharray="2 3" /><text x="80" y="56" textAnchor="middle" className="gx-t">air gap</text>
        <text x="80" y="116" textAnchor="middle" className="gx-t">glass · sealed gap · glass</text>
      </>)}
      {k === "laminated" && (<>
        {frame(52, 10)}{frame(98, 10)}{pane(62, 15)}{pane(83, 15)}
        <rect x={77} y={22} width={6} height={76} fill="#8a8a8a" />
        <text x="80" y="116" textAnchor="middle" className="gx-t">glass · PVB interlayer · glass</text>
      </>)}
      {k === "clear" && (<>
        {frame(62, 10)}{frame(88, 10)}{pane(72, 16, "#ffffff")}
        <path d="M20 44h44M20 60h44M20 76h44M96 44h44M96 60h44M96 76h44" stroke="#c8c8c8" strokeWidth="1" />
        <text x="80" y="116" textAnchor="middle" className="gx-t">single clear pane · full light</text>
      </>)}
    </svg>
  );
}

export default function GlassGuide() {
  return (
    <>
      <div className="gx">
        {GLASS.map((g, i) => (
          <article className="gx-card rv" key={g.key} style={{ transitionDelay: `${i * 60}ms` }}>
            <div className="gx-fig"><Section k={g.key} /></div>
            <div className="gx-body">
              <div className="gx-top"><span className="gx-n">{String(i + 1).padStart(2, "0")}</span><span className="gx-short">{g.short}</span></div>
              <h3 className="gx-name">{g.name}</h3>
              <p className="gx-sum">{g.summary}</p>
              <ul className="gx-meters" aria-label={`${g.name} at a glance`}>
                {g.meters.map(([m, v]) => (
                  <li key={m}><span>{m}</span><i aria-hidden="true">{[1, 2, 3, 4].map((d) => <b key={d} className={d <= v ? "on" : ""} />)}</i><em className="sr">{v} of 4</em></li>
                ))}
              </ul>
              <div className="gx-best"><span>Ideal for</span><div>{g.best.map((b) => (<span className="chip" key={b}>{b}</span>))}</div></div>
              <p className="gx-off">Offered with: {g.offered}</p>
            </div>
          </article>
        ))}
      </div>
      <div className="gx-foot rv">
        <div>
          <h3 className="h3">Then choose the finish.</h3>
          <p className="muted">Frame finishes and colours depend on the system you pick. Tell us your space and we will suggest the right glass and the finishes available for it — glass thickness for every system is listed on its product page.</p>
        </div>
        <QuoteButton label="Help me choose" />
      </div>
      <p className="gx-note">Ratings compare the glass types with each other in general terms. Final glass selection depends on opening size, system and site conditions.</p>
    </>
  );
}
