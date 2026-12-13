"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Blueprint.module.css";

// One finding from the worked example, traced through to its test.
const layers = [
  { id: "Finding", type: "Analysis", text: "Most missed deadlines were only noticed after they had passed." },
  { id: "BR-01", type: "Business rule", text: "Every request gets a target response date 30 days from receipt." },
  { id: "NFR-02", type: "Requirement", text: "A dashboard flags open requests with 5 days or fewer left." },
  { id: "US-03", type: "User story", text: "As a practice manager, I want to see requests close to their target date, so that none are missed." },
  { id: "AC", type: "Acceptance criteria", text: "Given 5 or fewer days left, when I open the dashboard, then the request is flagged and sorted to the top." },
  { id: "UAT-06", type: "Test", text: "Open the dashboard with a request at day 26: it is flagged and sorted to the top." },
];

// Scroll through the section and the stack of layers separates, labelled, then comes back together.
export function Exploded({ heading }: { heading: React.ReactNode }) {
  const section = useRef<HTMLDivElement>(null);
  const plates = useRef<(HTMLDivElement | null)[]>([]);
  const [e, setE] = useState(1); // fully apart until scripts run, and under reduced motion
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const el = section.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setAnimated(true);
    let raf = 0, on = false;
    const frame = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      const p = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0;
      const k = Math.min(1, Math.max(0, (p - 0.08) / 0.84));
      setE(Math.pow(Math.sin(k * Math.PI), 0.7));
    };
    const onScroll = () => { if (on && !raf) raf = requestAnimationFrame(frame); };
    const io = new IntersectionObserver(([en]) => { on = en.isIntersecting; if (on) onScroll(); }, { rootMargin: "100px" });
    io.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    const small = window.innerWidth < 900, n = layers.length;
    const gap = (small ? 6 : 8) + e * (small ? 46 : 78);
    plates.current.forEach((p, i) => {
      if (!p) return;
      const z = (i - (n - 1) / 2) * gap;
      const lift = e * Math.sin((i / (n - 1)) * Math.PI) * (small ? 10 : 22);
      p.style.transform = `translate3d(${lift}px, ${-lift}px, ${z}px)`;
    });
  }, [e]);

  const n = layers.length;
  let current = 0;
  const on = layers.map((_, i) => {
    const v = e > ((i + 0.2) / n) * 0.95;
    if (v) current = i;
    return v;
  });

  return (
    <div ref={section} className={`${styles.ex} ${animated ? "" : styles.exStatic}`}>
      <div className={`container ${styles.exPin}`}>
        <div className={styles.exStage} aria-hidden="true">
          <div className={styles.exStack}>
            {layers.map((l, i) => (
              <div key={l.id} ref={(el) => { plates.current[i] = el; }} className={styles.exPlate}>
                <span className={styles.exId}>{l.id}</span>
                <span className={styles.exType}>{l.type}</span>
              </div>
            ))}
          </div>
        </div>
        <div>
          {heading}
          <ol className={styles.exList}>
            {layers.map((l, i) => (
              <li key={l.id} className={`${on[i] ? styles.exOn : ""} ${i === current ? styles.exCur : ""}`}>
                <span className={styles.exId}>{l.id}</span>
                <span>
                  <b>{l.type}.</b> {l.text}
                </span>
              </li>
            ))}
          </ol>
          <p className={styles.exState} aria-hidden="true">
            {e < 0.05 ? "Assembled" : e > 0.95 ? "Exploded: six layers, one trace" : "Separating layers"}
          </p>
        </div>
      </div>
    </div>
  );
}
