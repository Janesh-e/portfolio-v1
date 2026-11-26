import { useMemo } from "react";
import type { Domain } from "@/data/content";
import { heat, rng } from "@/lib/heat";
import { usePrefersReducedMotion } from "@/hooks/use-motion";

// All figures share one 400 x 300 canvas, the field's dot language and the heat ramp.

const INK = "rgba(232,236,239,0.16)";
const LINE = "rgba(232,236,239,0.2)";

function Label({ x, y, children, anchor = "middle" }: { x: number; y: number; children: string; anchor?: "start" | "middle" | "end" }) {
  return (
    <text x={x} y={y} textAnchor={anchor} className="fig-label">
      {children}
    </text>
  );
}

function d(delay: number, dur = 1.2): React.CSSProperties {
  return { ["--delay" as string]: `${delay}s`, ["--dur" as string]: `${dur}s`, ["--len" as string]: 1 };
}

function Traveller({ path, dur, begin = "0s", color = heat(1), r = 3.5 }: { path: string; dur: string; begin?: string; color?: string; r?: number }) {
  const reduce = usePrefersReducedMotion();
  if (reduce) return null;
  return (
    <circle r={r} fill={color}>
      <animateMotion dur={dur} begin={begin} repeatCount="indefinite" path={path} keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines="0.65 0 0.35 1" />
    </circle>
  );
}

/* TheraSage: a message through a stateful agent graph */
function Agents() {
  const nodes = [
    { id: "in", x: 44, y: 150, label: "voice or text" },
    { id: "emo", x: 140, y: 78, label: "emotion" },
    { id: "mem", x: 140, y: 226, label: "memory" },
    { id: "state", x: 222, y: 150, label: "graph state" },
    { id: "cbt", x: 304, y: 78, label: "CBT tools" },
    { id: "reply", x: 304, y: 226, label: "reply" },
    { id: "out", x: 366, y: 150, label: "speech" },
  ];
  const n = Object.fromEntries(nodes.map((v) => [v.id, v]));
  const edges: [string, string][] = [
    ["in", "emo"],
    ["emo", "state"],
    ["mem", "state"],
    ["state", "mem"],
    ["state", "cbt"],
    ["cbt", "reply"],
    ["state", "reply"],
    ["reply", "out"],
  ];
  const curve = (a: string, b: string, bend = 0) => {
    const A = n[a];
    const B = n[b];
    const mx = (A.x + B.x) / 2 + bend;
    const my = (A.y + B.y) / 2 - bend;
    return `M${A.x},${A.y} Q${mx},${my} ${B.x},${B.y}`;
  };
  const main = `M44,150 Q92,114 140,78 Q181,114 222,150 Q263,114 304,78 Q304,152 304,226 Q335,188 366,150`;
  return (
    <>
      {edges.map(([a, b], i) => (
        <path
          key={a + b}
          d={curve(a, b, a === "state" && b === "mem" ? 18 : a === "mem" ? -18 : 0)}
          pathLength={1}
          className="draw"
          style={d(0.1 + i * 0.12, 0.9)}
          stroke={LINE}
          strokeWidth={1.2}
          fill="none"
        />
      ))}
      <Traveller path={main} dur="3.2s" />
      <Traveller path={main} dur="3.2s" begin="1.6s" color={heat(0.55)} r={2.5} />
      {nodes.map((v, i) => (
        <g key={v.id} className="fade-in" style={d(0.15 + i * 0.1)}>
          <circle cx={v.x} cy={v.y} r={v.id === "state" ? 10 : 7} fill="#12161a" stroke={v.id === "state" ? heat(1) : heat(0.3 + i * 0.1)} strokeWidth={1.4} />
          <circle cx={v.x} cy={v.y} r={2.4} fill={v.id === "state" ? heat(1) : heat(0.3 + i * 0.1)} />
          <Label x={v.x} y={v.y + (v.y < 150 ? -18 : 26)}>{v.label}</Label>
        </g>
      ))}
    </>
  );
}

/* AstroChat: a query retrieves its nearest passages, then the answer is written */
function Rag() {
  const { docs, top } = useMemo(() => {
    const r = rng(7);
    const docs = Array.from({ length: 54 }, () => ({ x: 120 + r() * 150, y: 40 + r() * 220 }));
    const q = { x: 196, y: 140 };
    const top = [...docs]
      .map((p, i) => ({ ...p, i, d: Math.hypot(p.x - q.x, p.y - q.y) }))
      .sort((a, b) => a.d - b.d)
      .slice(0, 4);
    return { docs, top };
  }, []);
  const topSet = new Set(top.map((t) => t.i));
  return (
    <>
      {docs.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={topSet.has(i) ? 4 : 2.2} fill={topSet.has(i) ? heat(0.85) : INK} className={topSet.has(i) ? "fade-in" : undefined} style={topSet.has(i) ? d(0.9) : undefined} />
      ))}
      {top.map((t, i) => (
        <path key={`q${i}`} d={`M40,150 Q${(40 + t.x) / 2},${t.y - 30} ${t.x},${t.y}`} pathLength={1} className="draw" style={d(0.25 + i * 0.12, 0.8)} stroke={heat(0.4 + i * 0.12)} strokeWidth={1.2} fill="none" />
      ))}
      {top.map((t, i) => (
        <path key={`a${i}`} d={`M${t.x},${t.y} Q${(t.x + 360) / 2},${t.y + 20} 360,150`} pathLength={1} className="draw" style={d(1.2 + i * 0.1, 0.8)} stroke={heat(0.75 + i * 0.06)} strokeWidth={1.2} fill="none" />
      ))}
      <g className="fade-in" style={d(0)}>
        <circle cx={40} cy={150} r={7} fill="#12161a" stroke={heat(0.2)} strokeWidth={1.4} />
        <circle cx={40} cy={150} r={2.4} fill={heat(0.2)} />
        <Label x={40} y={178}>question</Label>
      </g>
      <g className="fade-in" style={d(1.6)}>
        <circle cx={360} cy={150} r={9} fill="#12161a" stroke={heat(1)} strokeWidth={1.4} />
        <circle cx={360} cy={150} r={3} fill={heat(1)} />
        <Label x={360} y={180}>grounded answer</Label>
      </g>
      <Label x={195} y={286}>retrieved: 4 nearest passages</Label>
    </>
  );
}

/* Nirman Netra: a detector scans a tile and boxes a structure */
function Vision() {
  const cells = useMemo(() => {
    const r = rng(21);
    const out: { x: number; y: number; v: number }[] = [];
    for (let row = 0; row < 11; row++) {
      for (let col = 0; col < 16; col++) {
        const x = 40 + col * 21.5;
        const y = 34 + row * 21.5;
        const inA = col >= 8 && col <= 11 && row >= 2 && row <= 5;
        const inB = col >= 2 && col <= 4 && row >= 6 && row <= 8;
        const v = inA ? 0.75 + r() * 0.25 : inB ? 0.45 + r() * 0.2 : r() * 0.28;
        out.push({ x, y, v });
      }
    }
    return out;
  }, []);
  return (
    <>
      {cells.map((c, i) => (
        <rect key={i} x={c.x - 3.5} y={c.y - 3.5} width={7} height={7} rx={1.5} fill={c.v > 0.4 ? heat(c.v * 0.6) : `rgba(232,236,239,${0.06 + c.v * 0.5})`} />
      ))}
      <rect x={198} y={63} width={98} height={98} rx={4} pathLength={1} className="draw" style={d(1.1, 0.9)} stroke={heat(1)} strokeWidth={1.6} fill="none" />
      <g className="fade-in" style={d(1.8)}>
        <rect x={198} y={44} width={74} height={17} rx={3} fill={heat(1)} />
        <text x={204} y={56} className="fig-label fig-label--on">structure</text>
      </g>
      <rect x={70} y={155} width={77} height={77} rx={4} pathLength={1} className="draw" style={d(1.5, 0.9)} stroke={heat(0.55)} strokeWidth={1.3} strokeDasharray="1" fill="none" />
      <ScanLine />
    </>
  );
}

function ScanLine() {
  const reduce = usePrefersReducedMotion();
  if (reduce) return null;
  return (
    <rect x={30} y={24} width={350} height={2} fill={heat(0.9, 0.7)}>
      <animate attributeName="y" values="24;262;24" dur="4s" repeatCount="indefinite" />
    </rect>
  );
}

/* Toxin detection: report tokens weighted and routed to a hazard class */
function Nlp() {
  const tokens = [
    { t: "mould", w: 0.95 },
    { t: "found", w: 0.3 },
    { t: "in", w: 0.05 },
    { t: "sealed", w: 0.25 },
    { t: "yoghurt", w: 0.7 },
    { t: "batch", w: 0.15 },
  ];
  const classes = ["biological", "chemical", "foreign body", "allergens"];
  const tx = (i: number) => 38 + i * 56;
  const cx = (i: number) => 62 + i * 92;
  return (
    <>
      {tokens.map((k, i) => (
        <g key={k.t} className="fade-in" style={d(i * 0.08)}>
          <rect x={tx(i)} y={52} width={50} height={26} rx={6} fill={heat(k.w, 0.15 + k.w * 0.75)} stroke={heat(k.w, 0.8)} strokeWidth={1} />
          <text x={tx(i) + 25} y={69} textAnchor="middle" className={k.w > 0.6 ? "fig-label fig-label--on" : "fig-label"}>
            {k.t}
          </text>
        </g>
      ))}
      {tokens.map((k, i) =>
        classes.map((_, j) => {
          const strong = j === 0;
          const op = strong ? 0.25 + k.w * 0.75 : 0.08 + k.w * 0.12;
          return (
            <path
              key={`${i}-${j}`}
              d={`M${tx(i) + 25},80 C${tx(i) + 25},150 ${cx(j)},160 ${cx(j)},222`}
              pathLength={1}
              className="draw"
              style={d(0.5 + i * 0.06 + j * 0.03, 0.9)}
              stroke={strong ? heat(k.w, op) : `rgba(232,236,239,${op})`}
              strokeWidth={strong ? 1 + k.w * 1.4 : 1}
              fill="none"
            />
          );
        }),
      )}
      {classes.map((c, j) => (
        <g key={c} className="fade-in" style={d(1.1 + j * 0.06)}>
          <rect x={cx(j) - 40} y={224} width={80} height={28} rx={14} fill={j === 0 ? heat(1) : "#12161a"} stroke={j === 0 ? heat(1) : LINE} />
          <text x={cx(j)} y={242} textAnchor="middle" className={j === 0 ? "fig-label fig-label--on" : "fig-label"}>
            {c}
          </text>
        </g>
      ))}
      <Label x={200} y={30}>an example report, weighted token by token</Label>
    </>
  );
}

/* Diabetes risk: two classes split by a learned boundary */
function Tabular() {
  const pts = useMemo(() => {
    const r = rng(11);
    return Array.from({ length: 70 }, () => {
      const x = 40 + r() * 320;
      const y = 30 + r() * 240;
      const boundary = 230 - 0.0028 * (x - 60) * (x - 60) - (x - 40) * 0.1;
      const cls = y < boundary + (r() - 0.5) * 40 ? 1 : 0;
      return { x, y, cls };
    });
  }, []);
  const curve = Array.from({ length: 33 }, (_, i) => {
    const x = 40 + i * 10;
    const y = 230 - 0.0028 * (x - 60) * (x - 60) - (x - 40) * 0.1;
    return `${i === 0 ? "M" : "L"}${x},${y.toFixed(1)}`;
  }).join(" ");
  return (
    <>
      <line x1={40} y1={270} x2={364} y2={270} stroke={LINE} />
      <line x1={40} y1={30} x2={40} y2={270} stroke={LINE} />
      {pts.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={3.2} fill={p.cls ? heat(1, 0.9) : heat(0.12, 0.9)} className="fade-in" style={d((i % 14) * 0.04)} />
      ))}
      <path d={curve} pathLength={1} className="draw" style={d(0.6, 1.6)} stroke="#e8ecef" strokeWidth={1.6} fill="none" />
      <Label x={360} y={290} anchor="end">glucose, BMI, age and 8+ engineered features</Label>
    </>
  );
}

/* Rover: a planned path around obstacles on an occupancy grid */
function Robotics() {
  const obstacles = [
    { x: 120, y: 150, w: 44, h: 88 },
    { x: 210, y: 50, w: 44, h: 110 },
    { x: 290, y: 170, w: 66, h: 44 },
  ];
  const path = "M48,250 L100,250 Q182,262 186,190 L186,120 Q190,30 270,30 L280,30 Q350,40 340,110 L352,140";
  const dots = useMemo(() => {
    const out: { x: number; y: number }[] = [];
    for (let row = 0; row < 12; row++) for (let col = 0; col < 17; col++) out.push({ x: 36 + col * 20.5, y: 32 + row * 21 });
    return out;
  }, []);
  return (
    <>
      {dots.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={1.5} fill={INK} />
      ))}
      {obstacles.map((o, i) => (
        <rect key={i} x={o.x} y={o.y} width={o.w} height={o.h} rx={6} fill="rgba(232,236,239,0.08)" stroke="rgba(232,236,239,0.24)" className="fade-in" style={d(i * 0.1)} />
      ))}
      <path d={path} pathLength={1} className="draw" style={d(0.4, 1.8)} stroke={heat(0.75)} strokeWidth={1.8} strokeLinecap="round" fill="none" />
      <circle cx={48} cy={250} r={5} fill="#12161a" stroke={heat(0.2)} strokeWidth={1.5} />
      <g className="fade-in" style={d(2)}>
        <circle cx={352} cy={140} r={8} fill="none" stroke={heat(1)} strokeWidth={1.5} />
        <circle cx={352} cy={140} r={2.5} fill={heat(1)} />
        <Label x={352} y={166}>goal</Label>
      </g>
      <Label x={48} y={276}>start</Label>
      <Traveller path={path} dur="4.5s" r={4.5} />
    </>
  );
}

const FIGS: Record<Domain, () => JSX.Element> = {
  agents: Agents,
  rag: Rag,
  vision: Vision,
  nlp: Nlp,
  tabular: Tabular,
  robotics: Robotics,
};

export default function MLFigure({ domain }: { domain: Domain }) {
  const Fig = FIGS[domain];
  return (
    <svg viewBox="0 0 400 300" role="img" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
      <Fig />
    </svg>
  );
}
