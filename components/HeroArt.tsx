import styles from "./HeroArt.module.css";

// The hero tells the site's story: a tangled scribble (a messy business problem) that becomes a clear,
// dotted route over the hills to a summit, through the stages of how I work. It draws itself on load.
// Light mode is day; dark mode is night, with stars that link into a faint network.

const W = 1200;
const H = 514;

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const rand = seeded(42);
const stars = Array.from({ length: 70 }, () => ({
  x: Math.round(rand() * W),
  y: Math.round(rand() * 230),
  r: rand() < 0.15 ? 1.8 : rand() < 0.5 ? 1.2 : 0.8,
  o: 0.35 + rand() * 0.6,
}));

// A small constellation that reads as a network graph.
const nodes = [
  [470, 70],
  [560, 112],
  [650, 64],
  [742, 120],
  [612, 168],
  [828, 82],
] as const;
const links = [
  [0, 1],
  [1, 2],
  [2, 3],
  [1, 4],
  [3, 4],
  [3, 5],
  [2, 5],
] as const;

const MESS = "M40 478 C 62 446, 98 504, 80 468 S 122 438, 132 482 S 88 502, 110 460 S 172 448, 150 488 S 176 494, 190 476";
const ROUTE = "M190 476 C 250 466, 290 452, 330 446 C 400 436, 470 424, 520 410 C 590 392, 650 384, 700 372 C 770 356, 820 346, 860 328 C 920 300, 985 248, 1030 212";

const milestones = [
  { x: 330, y: 446, label: "Discover", w: 92 },
  { x: 520, y: 410, label: "Analyse", w: 84 },
  { x: 700, y: 372, label: "Design", w: 74 },
  { x: 860, y: 328, label: "Specify", w: 84 },
];

export function HeroArt({ title }: { title: string }) {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" role="img" aria-labelledby="hero-art-title" className={styles.svg}>
      <title id="hero-art-title">{title}</title>
      <defs>
        <mask id="hero-route-mask" maskUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}>
          <path d={`${MESS} ${ROUTE.replace(/^M190 476/, "L190 476")}`} pathLength={1} className={styles.reveal} />
        </mask>
      </defs>

      {/* sky */}
      <rect width={W} height={H} fill="var(--art-sky)" />
      <g className={styles.night}>
        {stars.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#e8e8f2" opacity={s.o} />
        ))}
        {links.map(([a, b]) => (
          <line key={`${a}-${b}`} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke="#5fc7cf" strokeWidth="1" opacity="0.35" />
        ))}
        {nodes.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="2.6" fill="#5fc7cf" opacity="0.85" />
        ))}
      </g>
      <circle cx="190" cy="132" r="44" fill="var(--art-sun)" />

      {/* hills */}
      <path d="M0 300 C 120 262 220 236 330 252 S 560 204 720 230 S 935 196 1030 205 S 1150 236 1200 244 V514 H0Z" fill="var(--art-far)" />
      <path d="M0 352 C 140 312 250 292 400 326 S 640 280 790 318 S 1010 290 1200 330 V514 H0Z" fill="var(--art-mid)" />
      <path d="M0 418 C 170 380 320 384 480 408 S 760 368 910 398 S 1100 386 1200 404 V514 H0Z" fill="var(--art-near)" />
      <path d="M0 470 C 200 448 380 462 560 456 S 880 436 1040 452 S 1160 450 1200 456 V514 H0Z" fill="var(--art-front)" />

      {/* the route: messy start, clear path */}
      <g mask="url(#hero-route-mask)">
        <path d={MESS} fill="none" stroke="var(--art-mess)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d={ROUTE} fill="none" stroke="var(--art-trail)" strokeWidth="1.5" opacity="0.45" />
        <path d={ROUTE} fill="none" stroke="var(--art-trail)" strokeWidth="5" strokeLinecap="round" strokeDasharray="0.1 14" />
      </g>

      {/* milestones */}
      {milestones.map((m, i) => (
        <g key={m.label} className={styles.milestone} style={{ animationDelay: `${0.9 + i * 0.35}s` }}>
          <circle cx={m.x} cy={m.y} r="7" fill="var(--art-trail)" />
          <circle cx={m.x} cy={m.y} r="13" fill="none" stroke="var(--art-trail)" strokeWidth="1.5" opacity="0.6" />
          <g className={styles.label}>
            <rect x={m.x - m.w / 2} y={m.y - 52} width={m.w} height={28} rx={14} fill="var(--surface)" opacity="0.94" />
            <text x={m.x} y={m.y - 33} textAnchor="middle" className={styles.labelText}>
              {m.label}
            </text>
          </g>
        </g>
      ))}

      {/* summit */}
      <g className={styles.milestone} style={{ animationDelay: "2.4s" }}>
        <line x1="1030" y1="212" x2="1030" y2="168" stroke="var(--art-flagpole)" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M1031 168 L1062 179 L1031 190 Z" fill="var(--art-trail)" />
        <circle cx="1030" cy="212" r="5" fill="var(--art-trail)" />
        <g className={styles.label}>
          <rect x={1030 - 44} y={124} width={88} height={30} rx={15} fill="var(--primary)" />
          <text x={1030} y={144} textAnchor="middle" className={styles.labelTextStrong}>
            Decide
          </text>
        </g>
      </g>
    </svg>
  );
}
