"use client";

import Link from "next/link";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { stages } from "@/content/chapters";
import styles from "./Chapters.module.css";

gsap.registerPlugin(ScrollTrigger);

// "How an engagement runs": on wide screens the section pins and the five stage cards slide past
// as you scroll, with a stage counter. On phones, or with reduced motion, it's a plain swipeable row.
export function HowTrack({ mark }: { mark?: ReactNode }) {
  const section = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLOListElement>(null);
  // -1 while not pinned: every card is shown as active and the counter is hidden.
  const [stage, setStage] = useState(-1);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
      const el = track.current!;
      const vp = viewport.current!;
      section.current!.dataset.pinned = "";
      vp.scrollLeft = 0;
      setStage(0);
      const distance = () => Math.max(0, el.scrollWidth - vp.clientWidth);
      const tween = gsap.to(el, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section.current,
          start: "top top",
          end: () => `+=${distance() * 1.6 + window.innerHeight * 0.3}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
          // Created after the page-wide reveals, so measure this one first.
          refreshPriority: 1,
          onUpdate: (self) => setStage(Math.min(stages.length - 1, Math.floor(self.progress * stages.length))),
        },
      });
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
        delete section.current?.dataset.pinned;
        setStage(-1);
      };
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={section} className={styles.how}>
      <div className={`container ${styles.howHead}`}>
        <div>
          {mark}
          <h2 id="how-i-work" className={styles.howTitle}>
            How an engagement runs
          </h2>
          <p className={styles.howIntro}>The same five stages as the route above, from a vague brief to a confident decision.</p>
        </div>
        {stage >= 0 && (
          <p className={styles.howCounter} aria-hidden="true">
            <span>{stages[stage].num}</span> / {String(stages.length).padStart(2, "0")} · {stages[stage].name}
          </p>
        )}
      </div>
      <div ref={viewport} className={styles.howViewport}>
      <ol ref={track} className={styles.howTrack}>
        {stages.map((s, i) => (
          <li key={s.num} className={`${styles.howCard} ${stage < 0 || i <= stage ? styles.howCardOn : ""} ${i === stage ? styles.howCardCurrent : ""}`}>
            <span className={styles.howNum}>{s.num}</span>
            <h3 className={styles.howName}>{s.name}</h3>
            <p className={styles.howText}>{s.text}</p>
            <p className={styles.howOutput}>{s.output}</p>
            <Link href={s.href} className={styles.howLink}>
              See it in the worked example →
            </Link>
          </li>
        ))}
      </ol>
      </div>
    </div>
  );
}
