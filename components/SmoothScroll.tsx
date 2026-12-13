"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Smooth scrolling with Lenis, driven by GSAP's ticker so ScrollTrigger animations stay in sync.
// Off for anyone whose device asks for reduced motion: they get normal native scrolling.
export function SmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);
  const backRef = useRef(false);
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ lerp: 0.12, anchors: { offset: -24 }, autoRaf: false });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    const onPop = () => (backRef.current = true);
    window.addEventListener("popstate", onPop);

    return () => {
      window.removeEventListener("popstate", onPop);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Lenis remembers where it was on the last page, so without this a new page opens at the
  // old scroll position (often the very bottom). Start each new page at the top, or at its
  // #section if the link has one; Back and Forward keep the browser's own restored position.
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    const back = backRef.current;
    backRef.current = false;
    const raf = requestAnimationFrame(() => {
      lenis.resize();
      if (back) {
        lenis.scrollTo(window.scrollY, { immediate: true, force: true });
        return;
      }
      const target = window.location.hash ? document.getElementById(decodeURIComponent(window.location.hash.slice(1))) : null;
      lenis.scrollTo(target ?? 0, { immediate: true, force: true, offset: target ? -24 : 0 });
    });
    return () => cancelAnimationFrame(raf);
  }, [pathname]);

  return null;
}
