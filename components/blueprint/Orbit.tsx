"use client";

import Link from "next/link";
import Image from "next/image";
import { type ReactNode, useEffect, useRef, useState } from "react";
import styles from "./Blueprint.module.css";

export type OrbitItem = { href: string; title: string; kind: string; image?: string };

// Projects orbit the headline on a tilted ring: the back of the ring rides above it, dimmed; the
// front sweeps underneath, large and bright. Scrolling spins it faster; hovering or focusing pauses.
export function Orbit({ items, center }: { items: OrbitItem[]; center: ReactNode }) {
  const wrap = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLAnchorElement | null)[]>([]);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const el = wrap.current;
    // Phones get a swipeable row: a ring that small would bury the headline.
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce), (max-width: 719px)").matches) return;
    setAnimated(true);
    let ang = 0, vel = 0.0016, paused = false, lastY = window.scrollY, raf = 0, on = false;
    const pause = () => (paused = true), resume = () => (paused = false);
    el.addEventListener("pointerenter", pause);
    el.addEventListener("pointerleave", resume);
    el.addEventListener("focusin", pause);
    el.addEventListener("focusout", resume);
    const onScroll = () => { vel += (window.scrollY - lastY) * 0.00004; lastY = window.scrollY; };
    window.addEventListener("scroll", onScroll, { passive: true });
    const draw = () => {
      if (!paused) ang += vel;
      vel += (0.0016 - vel) * 0.04;
      const W = el.clientWidth, small = W < 720;
      const Rx = small ? W * 0.36 : Math.min(W * 0.4, 560), Ry = small ? 190 : 236;
      cards.current.forEach((c, i) => {
        if (!c) return;
        const th = ang + (i / items.length) * Math.PI * 2;
        const depth = (Math.sin(th) + 1) / 2;
        const x = Math.cos(th) * Rx;
        const y = Math.sin(th) * Ry + Math.sin(th * 2 + ang) * (small ? 10 : 18);
        const s = (small ? 0.5 : 0.58) + depth * 0.46;
        c.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${s})`;
        c.style.opacity = (0.18 + depth * 0.82).toFixed(3);
        c.style.zIndex = String(depth > 0.5 ? 500 + Math.round(depth * 100) : Math.round(depth * 100));
        c.style.pointerEvents = depth > 0.3 ? "auto" : "none";
      });
      raf = on ? requestAnimationFrame(draw) : 0;
    };
    const io = new IntersectionObserver(([en]) => { on = en.isIntersecting; if (on && !raf) raf = requestAnimationFrame(draw); }, { rootMargin: "200px" });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      el.removeEventListener("pointerenter", pause);
      el.removeEventListener("pointerleave", resume);
      el.removeEventListener("focusin", pause);
      el.removeEventListener("focusout", resume);
    };
  }, [items.length]);

  return (
    <div ref={wrap} className={`${styles.orbit} ${animated ? "" : styles.orbitStatic}`} data-hide-rail>
      <div className={styles.orbitCenter}>{center}</div>
      <div className={styles.orbitRing}>
        {items.map((it, i) => (
          <Link key={it.href} href={it.href} ref={(el) => { cards.current[i] = el; }} className={styles.orbitCard}>
            {it.image ? (
              <span className={styles.orbitPic}>
                <Image src={it.image} alt="" fill sizes="260px" />
              </span>
            ) : (
              <span className={`${styles.orbitPic} ${styles.orbitPicText}`}>{it.kind}</span>
            )}
            <span className={styles.orbitText}>
              <b>{it.title}</b>
              <span>{it.kind}</span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
