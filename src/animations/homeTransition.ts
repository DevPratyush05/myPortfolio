/**
 * Home -> interior ("singularity") event-horizon engulfing transition.
 *
 * Scroll-driven, reversible, scrubbed. Animation layer only.
 *
 * WHAT CHANGED vs. previous implementation:
 * - Removed the generic full-screen `#transition-veil` black overlay.
 * - No longer a "fade to black + separate section reveal".
 * - The transition is now driven by the ACTUAL black-hole composition:
 *   we scrub a clean `progress` 0..1 and call `scene.setTransition(p)`
 *   on the EXISTING `BlackHoleScene`, which scales the existing
 *   `frameScale` uniform so the event horizon expands and fills the
 *   viewport. NOT a screen-opacity overlay.
 *
 * RETAINED / PRESERVED:
 * - Standalone reference + shader math + renderer untouched.
 * - Black hole appearance outside transition unchanged (base restored
 *   at progress=0).
 * - Scene NOT reinitialized on scroll (same instance; no re-creation).
 * - Slow rotation, tilt, brightness, subtle mouse parallax, corrected
 *   edge framing unaffected.
 * - No scroll hijacking; native scroll + scrub; existing section nav +
 *   direct navigation unaffected; reversible; no per-frame React state.
 *
 * Singularity ordering: `#singularity` is revealed in sync at
 * progress=1 (event horizon has covered), so interior isn't popped
 * early; it's still revealed on direct navigation (progress snaps to
 * 1 when scrolled past) and always visible when reduced motion / no JS.
 *
 * prefers-reduced-motion: no scroll-driven growth; scene restored to
 * base framing; singularity left fully visible.
 */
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

  // Always start from a clean, unmodified scene + visible interior.
  getActiveBlackHoleScene()?.setTransition(0);
  if (singularity) gsap.set(singularity, { clearProps: "opacity" });

  if (reduced) {
    // No motion: no scroll-driven growth; interior always available.
    return noop;
  }

  // Hide singularity until the event horizon has engulfed; reversible.
  // (Never gates access: restored on kill + visible on direct nav.)
  if (singularity) gsap.set(singularity, { opacity: 0 });

  const trigger = ScrollTrigger.create({
    trigger: home,
    start: "top top",
    end: "bottom top",
    scrub: true,
    onUpdate: (self) => {
      const progress = self.progress;
      // Drive the SAME scene instance; no re-init, no React state.
      getActiveBlackHoleScene()?.setTransition(progress);
      // Reveal interior in sync at the correct visual moment.
      if (singularity) gsap.set(singularity, { opacity: progress });
    },
    onLeave: () => {
      getActiveBlackHoleScene()?.setTransition(1);
      if (singularity) gsap.set(singularity, { opacity: 1 });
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
    if (singularity) gsap.set(singularity, { clearProps: "opacity" });
  };
}
