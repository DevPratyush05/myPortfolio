/**
 * One-time Home -> interior ("singularity") transition.
 *
 * Animation layer only. It does NOT duplicate scene initialization and
 * does NOT manipulate the black-hole scene (no grow/engulf, no scroll
 * hijack, no shader/uniform changes). The standalone model itself does
 * not respond to scroll; scroll choreography lives here.
 *
 * Restrained: a scrubbed dark veil fades in at the seam then out to
 * reveal the interior. Reversible (scrub), non-blocking, and disabled
 * under prefers-reduced-motion. Direct section navigation is unaffected.
 */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { prefersReducedMotion } from "./motion";

gsap.registerPlugin(ScrollTrigger);

export function setupHomeTransition(): () => void {
  if (prefersReducedMotion()) return () => {};

  const home = document.querySelector<HTMLElement>("#home");
  const veil = document.querySelector<HTMLElement>("#transition-veil");
  if (!home || !veil) return () => {};

  gsap.set(veil, { opacity: 0, clearProps: "visibility" });

  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: home,
      start: "bottom 92%",
      end: "bottom 20%",
      scrub: true,
    },
  });

  timeline
    .to(veil, { opacity: 1, ease: "none" }, 0)
    .to(veil, { opacity: 0, ease: "none" }, 1);

  return () => {
    timeline.scrollTrigger?.kill();
    timeline.kill();
    gsap.set(veil, { opacity: 0 });
  };
}
