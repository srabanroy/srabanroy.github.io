"use client";

import { useEffect, useState } from "react";
import styles from "./Chapters.module.css";

export type RailItem = { id: string; num: string; name: string };

// A slim rail on wide screens: which chapter (or step) you're in, how far through you are, and a
// link to jump to any of them. A thin progress line across the top works on every screen size.
export function ChapterRail({ items, unit = "Stage" }: { items: RailItem[]; unit?: string }) {
  const [active, setActive] = useState(-1);
  const [progress, setProgress] = useState(0);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      const line = window.innerHeight * 0.4;
      let current = -1;
      items.forEach((it, i) => {
        const el = document.getElementById(it.id);
        if (el && el.getBoundingClientRect().top <= line) current = i;
      });
      // Wide visuals (the project orbit) ask the rail to step aside while they're in the middle of the screen.
      const h = window.innerHeight;
      setHidden([...document.querySelectorAll("[data-hide-rail]")].some((el) => {
        const r = el.getBoundingClientRect();
        return r.top < h * 0.55 && r.bottom > h * 0.45;
      }));
      setActive(current);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [items]);

  const current = items[active];

  return (
    <>
      <div className={`no-print ${styles.topProgress}`} style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
      <nav aria-label={`${unit}s on this page`} className={`no-print ${styles.rail} ${active >= 0 && !hidden ? styles.railOn : ""}`}>
        <p className={styles.railStatus} aria-hidden="true">
          {unit} {current ? current.num : "00"} / {String(items.length).padStart(2, "0")}
        </p>
        <ol className={styles.railList}>
          {items.map((it, i) => (
            <li key={it.id} className={i === active ? styles.railCurrent : i < active ? styles.railDone : undefined}>
              <a href={`#${it.id}`} aria-current={i === active ? "step" : undefined}>
                <span className={styles.railNum}>{it.num}</span>
                <span className={styles.railName}>{it.name}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
