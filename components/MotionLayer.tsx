"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Scroll-triggered motion for any page, driven by data attributes in the markup:
//   data-reveal         fade and rise when it scrolls into view
//   data-reveal-group   the same for each child, one after another
//   data-count="5"      count up to the number (with optional data-suffix="+")
// Rules that keep the site fast and accessible:
//   - Only content below the first screen is animated, so the headline (what Google times for
//     Largest Contentful Paint) is never hidden or delayed.
//   - Nothing is hidden in CSS: without JavaScript, or for search engines, all content is visible.
//   - Only opacity is animated, never visibility, so screen readers can still reach headings
//     that haven't scrolled into view yet.
//   - Everything is skipped when the device asks for reduced motion.
export function MotionLayer() {
  const pathname = usePathname();

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const fold = window.innerHeight * 0.9;
      const belowFold = (el: Element) => el.getBoundingClientRect().top > fold;

      gsap.utils
        .toArray<HTMLElement>("[data-reveal]")
        .filter(belowFold)
        .forEach((el) => {
          gsap.from(el, {
            opacity: 0,
            y: 28,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          });
        });

      gsap.utils
        .toArray<HTMLElement>("[data-reveal-group]")
        .filter(belowFold)
        .forEach((group) => {
          gsap.from(group.children, {
            opacity: 0,
            y: 24,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.08,
            scrollTrigger: { trigger: group, start: "top 86%", once: true },
          });
        });

      const counters = gsap.utils.toArray<HTMLElement>("[data-count]").filter(belowFold);
      counters.forEach((el) => {
        const end = Number(el.dataset.count);
        const suffix = el.dataset.suffix ?? "";
        const state = { value: 0 };
        el.textContent = `0${suffix}`;
        gsap.to(state, {
          value: end,
          duration: 1.4,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => {
            el.textContent = `${Math.round(state.value)}${suffix}`;
          },
        });
      });

      return () => {
        counters.forEach((el) => {
          el.textContent = `${el.dataset.count}${el.dataset.suffix ?? ""}`;
        });
      };
    });

    // Images and fonts can shift positions after load; re-measure trigger points then.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh).catch(() => {});

    return () => {
      window.removeEventListener("load", refresh);
      mm.revert();
    };
  }, [pathname]);

  return null;
}
