import styles from "./ProcessMap.module.css";

// A swimlane process map for the sample scenario, drawn as SVG.
// Lanes: 0 Patient, 1 Front desk, 2 Privacy officer, 3 Clinic system.

const LANE_H = 100;
const LABEL_W = 120;
const W = 1540;
const H = LANE_H * 4;
const BOX_W = 148;
const BOX_H = 56;
const D = 34; // diamond half-size

const cy = (lane: number) => LANE_H / 2 + lane * LANE_H;

type Node =
  | { kind: "box"; x: number; lane: number; lines: string[]; end?: boolean }
  | { kind: "diamond"; x: number; lane: number; lines: string[] };

const nodes: Node[] = [
  { kind: "box", x: 200, lane: 0, lines: ["Submit access or", "correction request"] },
  { kind: "box", x: 340, lane: 3, lines: ["Log request,", "set 30-day target"] },
  { kind: "box", x: 490, lane: 1, lines: ["Verify identity"] },
  { kind: "diamond", x: 650, lane: 1, lines: ["ID OK?"] },
  { kind: "box", x: 650, lane: 0, lines: ["Provide extra ID"] },
  { kind: "box", x: 810, lane: 2, lines: ["Assess request,", "check grounds"] },
  { kind: "diamond", x: 970, lane: 2, lines: ["Grant?"] },
  { kind: "box", x: 970, lane: 0, lines: ["Receives reasons", "and how to complain"], end: true },
  { kind: "box", x: 1130, lane: 2, lines: ["Prepare records", "or correct"] },
  { kind: "box", x: 1290, lane: 3, lines: ["Release securely,", "write audit entry"] },
  { kind: "box", x: 1450, lane: 0, lines: ["Receives records", "or notice"], end: true },
];

const edges: { d: string; label?: { x: number; y: number; text: string } }[] = [
  { d: `M200 ${cy(0) + BOX_H / 2} V${cy(3)} H${340 - BOX_W / 2}` },
  { d: `M340 ${cy(3) - BOX_H / 2} V${cy(1)} H${490 - BOX_W / 2}` },
  { d: `M${490 + BOX_W / 2} ${cy(1)} H${650 - D}` },
  { d: `M${650 + D} ${cy(1)} H810 V${cy(2) - BOX_H / 2}`, label: { x: 700, y: cy(1) - 8, text: "Yes" } },
  { d: `M650 ${cy(1) - D} V${cy(0) + BOX_H / 2}`, label: { x: 658, y: cy(0) + 46, text: "No" } },
  { d: `M${650 - BOX_W / 2} ${cy(0)} H490 V${cy(1) - BOX_H / 2}` },
  { d: `M${810 + BOX_W / 2} ${cy(2)} H${970 - D}` },
  { d: `M970 ${cy(2) - D} V${cy(0) + BOX_H / 2}`, label: { x: 978, y: cy(1), text: "No" } },
  { d: `M${970 + D} ${cy(2)} H${1130 - BOX_W / 2}`, label: { x: 1010, y: cy(2) - 8, text: "Yes" } },
  { d: `M1130 ${cy(2) + BOX_H / 2} V${cy(3)} H${1290 - BOX_W / 2}` },
  { d: `M${1290 + BOX_W / 2} ${cy(3)} H1450 V${cy(0) + BOX_H / 2}` },
];

function Label({ x, y, lines }: { x: number; y: number; lines: string[] }) {
  const start = y - ((lines.length - 1) * 16) / 2;
  return (
    <text x={x} textAnchor="middle" className={styles.nodeText}>
      {lines.map((l, i) => (
        <tspan key={l} x={x} y={start + i * 16 + 5}>
          {l}
        </tspan>
      ))}
    </text>
  );
}

export function ProcessMap({ lanes, title }: { lanes: string[]; title: string }) {
  return (
    <div className={styles.scroller} tabIndex={0} role="region" aria-label="Process map, scrolls sideways">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby="pm-title" className={styles.svg}>
        <title id="pm-title">{title}</title>
        <defs>
          <marker id="pm-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" className={styles.arrowHead} />
          </marker>
        </defs>
        {lanes.map((lane, i) => (
          <g key={lane}>
            <rect x={0} y={i * LANE_H} width={W} height={LANE_H} className={i % 2 ? styles.laneAlt : styles.lane} />
            <text x={12} y={cy(i) + 5} className={styles.laneText}>
              {lane}
            </text>
          </g>
        ))}
        <line x1={LABEL_W} y1={0} x2={LABEL_W} y2={H} className={styles.divider} />
        {edges.map((e) => (
          <g key={e.d}>
            <path d={e.d} className={styles.edge} markerEnd="url(#pm-arrow)" />
            {e.label && (
              <text x={e.label.x} y={e.label.y} className={styles.edgeText}>
                {e.label.text}
              </text>
            )}
          </g>
        ))}
        {nodes.map((n) =>
          n.kind === "box" ? (
            <g key={n.lines.join()}>
              <rect
                x={n.x - BOX_W / 2}
                y={cy(n.lane) - BOX_H / 2}
                width={BOX_W}
                height={BOX_H}
                rx={n.end ? 28 : 10}
                className={n.end ? styles.endBox : styles.box}
              />
              <Label x={n.x} y={cy(n.lane)} lines={n.lines} />
            </g>
          ) : (
            <g key={n.lines.join()}>
              <path
                d={`M${n.x} ${cy(n.lane) - D} L${n.x + D} ${cy(n.lane)} L${n.x} ${cy(n.lane) + D} L${n.x - D} ${cy(n.lane)} Z`}
                className={styles.diamond}
              />
              <Label x={n.x} y={cy(n.lane)} lines={n.lines} />
            </g>
          ),
        )}
      </svg>
    </div>
  );
}
