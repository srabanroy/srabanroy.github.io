"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Blueprint.module.css";

// One tangled line, drawn from a fixed seed so the server and the browser draw the same scribble.
const scribble = (() => {
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  let d = "M 80 300", x = 80, y = 300;
  for (let i = 0; i < 46; i++) {
    const nx = 60 + rnd() * 1080, ny = 40 + rnd() * 480;
    const cx = (x + nx) / 2 + (rnd() - 0.5) * 400, cy = (y + ny) / 2 + (rnd() - 0.5) * 300;
    d += ` Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${nx.toFixed(1)} ${ny.toFixed(1)}`;
    x = nx;
    y = ny;
  }
  return d;
})();

const notes = [
  { x: 90, y: 70, r: -6, a: "Where is the latest", b: "version of this?" },
  { x: 420, y: 40, r: 4, a: "We type it in", b: "twice, every week" },
  { x: 760, y: 90, r: -3, a: "Which number is", b: "the right one?" },
  { x: 150, y: 330, r: 5, a: "Who approved this", b: "change, and when?" },
  { x: 560, y: 300, r: -7, a: "Compliance needs", b: "an audit trail" },
  { x: 880, y: 360, r: 3, a: "The report takes", b: "two days to build" },
];

const stages = [
  { x: 120, name: "Discover", note: "The real problem" },
  { x: 360, name: "Analyse", note: "What the data says" },
  { x: 600, name: "Design", note: "The new process" },
  { x: 840, name: "Specify", note: "Rules, stories, tests" },
];

// Before and after: drag the divider (or use the arrow keys) from a messy process to a clear one.
export function BeforeAfter() {
  const [split, setSplit] = useState(50);
  const box = useRef<HTMLDivElement>(null);

  // One slow sweep the first time it's seen, so people notice it moves.
  useEffect(() => {
    const el = box.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0, timer = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        timer = window.setTimeout(() => {
          let t0 = 0;
          const run = (t: number) => {
            t0 ||= t;
            const k = Math.min(1, (t - t0) / 1800);
            setSplit(50 + Math.sin(k * Math.PI * 2) * 18);
            if (k < 1) raf = requestAnimationFrame(run);
          };
          raf = requestAnimationFrame(run);
        }, 700);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <figure className={styles.baFigure}>
      <div ref={box} className={styles.ba} style={{ ["--split" as string]: `${split}%` }}>
        <svg viewBox="0 0 1200 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <path d={scribble} fill="none" stroke="#8a877e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.75" />
          <g fontFamily="Geist Variable, Geist, sans-serif" fontSize="17" fontWeight="500" fill="#131209">
            {notes.map((n, i) => (
              <g key={n.a} transform={`translate(${n.x} ${n.y}) rotate(${n.r})`}>
                <rect width="250" height="92" rx="6" fill={i % 2 ? "#D9D3BA" : "#E8E2C8"} />
                <text x="18" y="38">{n.a}</text>
                <text x="18" y="62">{n.b}</text>
              </g>
            ))}
          </g>
        </svg>
        <svg className={styles.baAfter} viewBox="0 0 1200 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <g stroke="rgba(242,240,234,.07)">
            <path d="M0 70H1200M0 140H1200M0 210H1200M0 280H1200M0 350H1200M0 420H1200M0 490H1200M100 0V560M200 0V560M300 0V560M400 0V560M500 0V560M600 0V560M700 0V560M800 0V560M900 0V560M1000 0V560M1100 0V560" />
          </g>
          <path d="M120 250 H1080" stroke="#FF6B3D" strokeWidth="3" />
          <g fontFamily="Geist Variable, Geist, sans-serif" textAnchor="middle">
            {stages.map((s) => (
              <g key={s.name} transform={`translate(${s.x} 250)`}>
                <circle r="18" fill="#FF6B3D" />
                <text y="62" fill="#F2F0EA" fontSize="20" fontWeight="600">{s.name}</text>
                <text y="88" fill="#A9A69C" fontSize="15">{s.note}</text>
              </g>
            ))}
            <g transform="translate(1080 250)">
              <circle r="26" fill="#F2F0EA" />
              <path d="M-9 0l6 6 12-13" stroke="#131209" strokeWidth="4" fill="none" />
              <text y="70" fill="#F2F0EA" fontSize="20" fontWeight="600">Decide</text>
              <text y="96" fill="#A9A69C" fontSize="15">With confidence</text>
            </g>
          </g>
          <rect x="330" y="420" width="540" height="72" rx="16" fill="#272727" stroke="rgba(242,240,234,.12)" />
          <text x="600" y="463" textAnchor="middle" fontFamily="Geist Variable, Geist, sans-serif" fontSize="16" fontWeight="500" fill="#F2F0EA">
            One process · one source of truth · every decision traced
          </text>
        </svg>
        <span className={`${styles.baTag} ${styles.baTagL}`}>Before</span>
        <span className={`${styles.baTag} ${styles.baTagR}`}>After</span>
        <span className={styles.baBar} />
        <span className={styles.baKnob} aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            <path d="M9 6l-6 6 6 6M15 6l6 6-6 6" />
          </svg>
        </span>
        <input
          type="range"
          min={0}
          max={100}
          value={Math.round(split)}
          onChange={(e) => setSplit(Number(e.target.value))}
          aria-label="Compare the process before and after"
          className={styles.baInput}
        />
      </div>
      <figcaption className={styles.baNote}>
        Illustrative. Drag the divider, or use the arrow keys, to go from a messy process to a clear one.
      </figcaption>
    </figure>
  );
}
