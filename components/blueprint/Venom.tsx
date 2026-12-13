"use client";

import { type ReactNode, useEffect, useRef } from "react";
import styles from "./Blueprint.module.css";

// The contact button grows tendrils that reach for the cursor, and a field of dots leans toward it.
export function Venom({ href, children }: { href: string; children: ReactNode }) {
  const area = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const btn = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const sec = area.current, cv = canvas.current, b = btn.current;
    if (!sec || !cv || !b) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ptr = { x: -9999, y: -9999, on: false };
    const tend = Array.from({ length: 7 }, (_, i) => ({ a: (i / 7) * Math.PI * 2, grow: 0, ph: i * 1.7 }));
    let bx = 0, by = 0, raf = 0, on = false;
    const move = (e: PointerEvent) => { const r = cv.getBoundingClientRect(); ptr.x = e.clientX - r.left; ptr.y = e.clientY - r.top; ptr.on = true; };
    const leave = () => (ptr.on = false);
    sec.addEventListener("pointermove", move);
    sec.addEventListener("pointerleave", leave);
    const draw = (t: number) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = cv.clientWidth, H = cv.clientHeight;
      if (cv.width !== Math.round(W * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      const r = b.getBoundingClientRect(), cr = cv.getBoundingClientRect();
      const cx = r.left - cr.left + r.width / 2 - bx, cy = r.top - cr.top + r.height / 2 - by;
      const dx = ptr.x - cx, dy = ptr.y - cy, dist = Math.hypot(dx, dy);
      const near = ptr.on && dist < 340 ? 1 - dist / 340 : 0;
      ctx.fillStyle = "rgba(242,240,234,0.2)";
      const step = 28;
      for (let gx = step / 2; gx < W; gx += step) for (let gy = step / 2; gy < H; gy += step) {
        let px = gx, py = gy;
        if (ptr.on) {
          const ddx = ptr.x - gx, ddy = ptr.y - gy, dd = Math.hypot(ddx, ddy);
          const pull = Math.max(0, 1 - dd / 220) ** 2 * 18;
          if (dd > 0) { px += (ddx / dd) * pull; py += (ddy / dd) * pull; }
        }
        ctx.fillRect(px - 1.2, py - 1.2, 2.4, 2.4);
      }
      if (reduced) return;
      bx += ((near ? dx * 0.08 : 0) - bx) * 0.12;
      by += ((near ? dy * 0.08 : 0) - by) * 0.12;
      b.style.transform = `translate(${bx}px, ${by}px) scale(${1 + near * 0.06})`;
      ctx.lineCap = "round";
      tend.forEach((td) => {
        td.grow += ((near > 0 ? 1 : 0) - td.grow) * 0.06;
        if (td.grow < 0.01) return;
        const sx = cx + bx + Math.cos(td.a) * r.width * 0.42, sy = cy + by + Math.sin(td.a) * r.height * 0.42;
        const tx = sx + (ptr.x - sx) * td.grow * (0.86 + 0.12 * Math.sin(t / 400 + td.ph));
        const ty = sy + (ptr.y - sy) * td.grow * (0.86 + 0.12 * Math.cos(t / 350 + td.ph));
        const wob = 60 * Math.sin(t / 260 + td.ph);
        const mx = (sx + tx) / 2 - (ty - sy) * 0.25 + wob, my = (sy + ty) / 2 + (tx - sx) * 0.25 - wob;
        const g = ctx.createLinearGradient(sx, sy, tx, ty);
        g.addColorStop(0, "rgba(255,107,61,0.95)");
        g.addColorStop(1, "rgba(255,107,61,0.15)");
        ctx.strokeStyle = g;
        ctx.lineWidth = 9 * td.grow;
        ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(mx, my, tx, ty); ctx.stroke();
        ctx.lineWidth = 3 * td.grow;
        ctx.strokeStyle = "rgba(255,107,61,0.6)";
        ctx.beginPath(); ctx.arc(tx, ty, 5 * td.grow, 0, 7); ctx.stroke();
      });
    };
    const loop = (t: number) => { draw(t); raf = on && !reduced ? requestAnimationFrame(loop) : 0; };
    const io = new IntersectionObserver(([en]) => { on = en.isIntersecting; if (on && !raf) raf = requestAnimationFrame(loop); }, { rootMargin: "100px" });
    io.observe(sec);
    const onResize = () => reduced && draw(0);
    window.addEventListener("resize", onResize);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      sec.removeEventListener("pointermove", move);
      sec.removeEventListener("pointerleave", leave);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div ref={area} className={styles.venom}>
      <canvas ref={canvas} className={styles.venomCanvas} aria-hidden="true" />
      <div className={styles.venomInner}>
        {children}
        <a ref={btn} href={href} className={styles.venomBtn}>
          Email me
        </a>
      </div>
    </div>
  );
}
