import type { CSSProperties } from "react";

/**
 * Small looping animations for the topic cards on the home page.
 * Pure SVG + CSS (see .pv-* in index.css), so they are light and stop when the visitor prefers reduced motion.
 */
export type PreviewKind = "bigo" | "sort" | "search" | "stack" | "list" | "bst" | "graph";

const v = (vars: Record<string, string | number>) => vars as CSSProperties;

function BigOPreview() {
  const curves = [
    { d: "M10 80 L190 78", c: "b1" },
    { d: "M10 80 C60 66 120 62 190 58", c: "b2" },
    { d: "M10 80 L190 34", c: "b3" },
    { d: "M10 80 C80 74 140 50 190 16", c: "b5" },
  ];
  return (
    <svg viewBox="0 0 200 90" className="pv pv-bigo" aria-hidden="true">
      <path className="axis" d="M10 8 V80 H192" />
      {curves.map((k, i) => <path key={i} className={`curve-line ${k.c}`} d={k.d} pathLength={100} style={v({ "--d": `${i * 0.35}s` })} />)}
    </svg>
  );
}

/** A different starting order and rhythm for each sort, so the five cards don't move in step. */
const STARTS: Record<string, { from: number[]; step: number }> = {
  b5: { from: [62, 28, 80, 44, 18, 70, 36], step: 0.14 },
  b4: { from: [18, 80, 36, 62, 28, 70, 44], step: 0.05 },
  b3: { from: [28, 18, 44, 36, 70, 62, 80], step: 0.2 },
  b2: { from: [80, 70, 62, 44, 36, 28, 18], step: 0.09 },
  b1: { from: [44, 70, 18, 80, 28, 62, 36], step: 0.11 },
};
function SortPreview({ hue }: { hue: string }) {
  const { from: FROM, step } = STARTS[hue] ?? STARTS.b5;
  const TO = [...FROM].sort((a, b) => a - b);
  return (
    <svg viewBox="0 0 200 90" className={`pv pv-sort ${hue}`} aria-hidden="true">
      {FROM.map((h, i) => (
        <rect key={i} className="pv-bar" x={14 + i * 25} width={18} rx={3} y={4} height={80}
          style={v({ "--from": (h / 80).toFixed(3), "--to": (TO[i] / 80).toFixed(3), "--d": `${(i * step).toFixed(2)}s` })} />
      ))}
    </svg>
  );
}

function SearchPreview() {
  return (
    <svg viewBox="0 0 200 90" className="pv pv-search" aria-hidden="true">
      {Array.from({ length: 9 }, (_, i) => (
        <g key={i}>
          <rect className={`cellbox c${i}`} x={8 + i * 21} y={30} width={18} height={26} rx={4} />
          <text x={17 + i * 21} y={47} className="celltxt">{[3, 7, 19, 24, 42, 56, 71, 88, 91][i]}</text>
        </g>
      ))}
      <rect className="hop" x={8} y={27} width={18} height={32} rx={5} />
    </svg>
  );
}

function StackPreview() {
  return (
    <svg viewBox="0 0 200 90" className="pv pv-stack" aria-hidden="true">
      <rect className="pvbase" x={60} y={80} width={80} height={4} rx={2} />
      <rect className="pvplate" x={66} y={62} width={68} height={14} rx={4} />
      <rect className="pvplate" x={66} y={44} width={68} height={14} rx={4} />
      <rect className="pvplate top" x={66} y={26} width={68} height={14} rx={4} />
      <text className="lbl" x={150} y={36}>push</text>
      <text className="lbl pop" x={150} y={36}>pop</text>
    </svg>
  );
}

function ListPreview() {
  return (
    <svg viewBox="0 0 200 90" className="pv pv-list" aria-hidden="true">
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect className="lnode" x={6 + i * 50} y={32} width={30} height={24} rx={5} />
          {i < 3 && <path className="larrow" d={`M${38 + i * 50} 44 H${54 + i * 50}`} />}
        </g>
      ))}
      <circle className="walker" cx={21} cy={44} r={5} />
    </svg>
  );
}

function BstPreview() {
  const nodes = [[100, 16, 0], [56, 44, 1], [144, 44, 1], [32, 74, 2], [78, 74, 2], [122, 74, 2], [168, 74, 2]];
  const path = new Set([0, 2, 5]);
  return (
    <svg viewBox="0 0 200 90" className="pv pv-bst" aria-hidden="true">
      {[[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]].map(([a, b]) => (
        <line key={`${a}${b}`} className={`tedge ${path.has(a) && path.has(b) ? "on" : ""}`} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]}
          style={v({ "--d": `${nodes[b][2] * 0.5}s` })} />
      ))}
      {nodes.map(([x, y, depth], i) => (
        <circle key={i} className={`tdot ${path.has(i) ? "on" : ""}`} cx={x} cy={y} r={9} style={v({ "--d": `${depth * 0.5}s` })} />
      ))}
    </svg>
  );
}

function GraphPreview() {
  const P: Record<string, [number, number, number]> = { A: [100, 14, 0], B: [52, 40, 1], C: [148, 40, 1], D: [100, 64, 2], E: [176, 72, 2], F: [100, 84, 3] };
  const E = [["A", "B"], ["A", "C"], ["B", "D"], ["C", "D"], ["C", "E"], ["D", "F"]];
  return (
    <svg viewBox="0 0 200 92" className="pv pv-graph" aria-hidden="true">
      {E.map(([a, b]) => <line key={a + b} className="gline" x1={P[a][0]} y1={P[a][1]} x2={P[b][0]} y2={P[b][1]} style={v({ "--d": `${P[b][2] * 0.45}s` })} />)}
      {Object.entries(P).map(([k, [x, y, ring]]) => <circle key={k} className="gdot" cx={x} cy={y} r={7} style={v({ "--d": `${ring * 0.45}s` })} />)}
    </svg>
  );
}

export function Preview({ kind, hue = "b2" }: { kind: PreviewKind; hue?: string }) {
  switch (kind) {
    case "bigo": return <BigOPreview />;
    case "sort": return <SortPreview hue={hue} />;
    case "search": return <SearchPreview />;
    case "stack": return <StackPreview />;
    case "list": return <ListPreview />;
    case "bst": return <BstPreview />;
    case "graph": return <GraphPreview />;
  }
}
