import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { getActiveBlackHoleScene } from "../blackhole/BlackHoleScene";
import { prefersReducedMotion } from "./motion";

gsap.registerPlugin(ScrollTrigger);

const noop = () => {};

export function setupHomeTransition(): () => void {
  const home = document.querySelector<HTMLElement>("#home");
  const singularity = document.querySelector<HTMLElement>("#singularity");
  if (!home) return noop;

  const reduced = prefersReducedMotion();

  // Always start from a clean, unmodified scene.
  getActiveBlackHoleScene()?.setTransition(0);
  if (singularity) gsap.set(singularity, { clearProps: "visibility" });

  if (reduced) {
    // No motion: no scroll-driven growth; interior always available.
    return noop;
  }

  // Reveal interior only once the event horizon has engulfed; no black
  // overlay/filter; reversible; never blocks direct navigation.
  if (singularity) gsap.set(singularity, { visibility: "hidden" });

  const trigger = ScrollTrigger.create({
    trigger: home,
    start: "top top",
    end: "bottom top",
    scrub: true,
    onUpdate: (self) => {
      const progress = self.progress;
      // Drive the SAME scene instance; no re-init, no React state.
      getActiveBlackHoleScene()?.setTransition(progress);
      if (singularity) {
        gsap.set(singularity, {
          visibility: progress >= 1 ? "visible" : "hidden",
        });
      }
    },
    onLeave: () => {
      getActiveBlackHoleScene()?.setTransition(1);
      if (singularity) gsap.set(singularity, { visibility: "visible" });
    },
    onEnterBack: () => {
      // scrolling back up out of interior; progress drives reversal
    },
  });

  // Initial sync (e.g. after layout / direct deep links).
  trigger.update?.();
  ScrollTrigger.refresh();

  return () => {
    trigger.kill();
    getActiveBlackHoleScene()?.setTransition(0);
    if (singularity) gsap.set(singularity, { clearProps: "visibility" });
  };
}
