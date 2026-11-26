/**
 * Home -> interior ("singularity") event-horizon engulfing transition.
 *
 * Scroll-driven, reversible, scrubbed. Animation layer only.
 *
 * WHAT CHANGED vs. previous implementation:
 * - Removed the generic full-screen `#transition-veil` black overlay.
 * - No longer a "fade to black + separate section reveal".
 * - No `#singularity` opacity reveal synced on top of a dark section
 *   (that read as a "transparent black filter"). `#singularity` is
 *   NOT used as a screen overlay; ordering relies on the scene itself
 *   having engulfed + the interior simply scrolling in, unaffected.
 * - The transition is now driven by the ACTUAL black-hole composition:
 *   scrub `progress` 0..1 and call `scene.setTransition(p)` on the
 *   EXISTING `BlackHoleScene`, scaling the existing `frameScale`
 *   uniform so the event horizon + accretion disk progressively expand
 *   (apparent size ~ 1/frameScale), the disk moves beyond the viewport
 *   edges, and the central darkness fills the viewport. NOT a
 *   screen-opacity overlay; no unrelated black rectangle.
 *
 * RETAINED / PRESERVED:
 * - Standalone reference + shader math + renderer untouched.
 * - Black hole appearance outside transition unchanged (base restored
 *   at progress=0; no effect at progress 0).
 * - Scene NOT reinitialized on scroll (same instance; no re-creation).
 * - Slow rotation, Keplerian time, tilt, diskRoll, brightness, palette,
 *   screenOffset, blackHoleMass, camera, Doppler, subtle mouse
 *   parallax, bloom, pixelRatio unaffected. No shader rewrite.
 * - No scroll hijacking; native scroll + scrub; existing section nav +
 *   direct navigation unaffected; reversible; no per-frame React state.
 *
 * prefers-reduced-motion: no scroll-driven growth; scene restored to
 * base framing; interior always available.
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
