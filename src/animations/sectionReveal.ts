/**
 * Section reveals.
 *
 * Content is always in the DOM and readable; reveal is an enhancement
 * (opacity/transform only). Skipped under prefers-reduced-motion.
 * Reversible + does not break direct navigation. Cleanup kills
 * triggers.
 */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { prefersReducedMotion } from "./motion";

gsap.registerPlugin(ScrollTrigger);

export function setupSectionReveals(root: ParentNode = document): () => void {
  if (prefersReducedMotion()) return () => {};

  const elements = Array.from(
    root.querySelectorAll<HTMLElement>("[data-reveal]"),
  );
  const triggers: ScrollTrigger[] = [];

  elements.forEach((el) => {
    const tween = gsap.from(el, {
      opacity: 0,
      y: 28,
      duration: 0.8,
      ease: "power2.out",
      scrollTrigger: {
        trigger: el,
        start: "top 85%",
        toggleActions: "play reverse play reverse",
      },
    });
    if (tween.scrollTrigger) triggers.push(tween.scrollTrigger);
  });

  return () => {
    triggers.forEach((t) => t.kill());
  };
}

/** Recalculate ScrollTrigger after layout/hash changes (graceful jumps). */
export function refreshScrollTriggers(): void {
  ScrollTrigger.refresh();
}
