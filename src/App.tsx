import { useEffect } from "react";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { BottomDock } from "./components/BottomDock";
import { About } from "./sections/About";
import { Contact } from "./sections/Contact";
import { Home } from "./sections/Home";
import { Skills } from "./sections/Skills";
import { Work } from "./sections/Work";

import { setupHomeTransition } from "./animations/homeTransition";
import {
  refreshScrollTriggers,
  setupSectionReveals,
} from "./animations/sectionReveal";
import { prefersReducedMotion } from "./animations/motion";

const noop = () => {};

function setupSkillsEntrance(): () => void {
  const singularity = document.querySelector<HTMLElement>("#singularity");
  const skills = document.querySelector<HTMLElement>("#skills");
  if (!singularity || !skills || prefersReducedMotion()) return noop;

  const tween = gsap.fromTo(
    skills,
    { autoAlpha: 0, y: "14vh" },
    {
      autoAlpha: 1,
      y: 0,
      ease: "none",
      scrollTrigger: {
        trigger: singularity,
        start: "top top",
        end: "+=60%",
        scrub: true,
        invalidateOnRefresh: true,
      },
    },
  );

  return () => {
    tween.kill();
    gsap.set(skills, { clearProps: "opacity,visibility,transform" });
  };
}

export default function App() {
  useEffect(() => {
    const cleanupTransition = setupHomeTransition();
    const cleanupSkillsEntrance = setupSkillsEntrance();

    const revealEls = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    );

    const resetRevealState = () => {
      if (revealEls.length > 0) {
        gsap.set(revealEls, { clearProps: "opacity,transform" });
      }
    };

    const restoreReveal = () => {
      gsap.killTweensOf(revealEls);
      if (revealEls.length > 0) {
        gsap.set(revealEls, { opacity: 1, clearProps: "opacity,transform" });
      }
    };

    // Never permanently hide content if the reveal animation can't run.
    let cleanupReveals: () => void = noop;
    try {
      resetRevealState();
      cleanupReveals = setupSectionReveals();
    } catch {
      restoreReveal();
      cleanupReveals = noop;
    }

    // Re-measure after async layout settles.
    //
    // `setupSectionReveals` builds triggers immediately, and we refresh
    // once in `requestAnimationFrame`, but `loading="lazy"` images size
    // their sections AFTER that. If `start`/`end` are measured before
    // those images load (and the section grows), `onLeave` can fire
    // while content is still on screen and `toggleActions: "... reverse"`
    // reverses the reveal (opacity -> 0). Native dock navigation hides
    // this because `onHashChange` -> `refreshScrollTriggers()` runs.
    // Re-refresh reliably WITHOUT touching src/animations/*:
    //  - once everything has loaded (`window.load`),
    //  - as each image finishes loading (incl. lazy) or errors,
    //  - once web fonts are ready,
    //  - and once more after a settled frame.
    const onWindowLoad = () => refreshScrollTriggers();
    window.addEventListener("load", onWindowLoad);

    const images = Array.from(document.images);
    // Re-measure on a following frame, after the browser applies the
    // newly-sized image to layout.
    const onImageSettled = () =>
      requestAnimationFrame(() => refreshScrollTriggers());
    images.forEach((img) => {
      // NOTE: `img.complete` is `true` for `loading="lazy"` images that
      // haven't STARTED loading yet, so don't gate on it — always listen.
      img.addEventListener("load", onImageSettled);
      // a missing image must not leave stale measurements either
      img.addEventListener("error", onImageSettled);
    });

    const fontsReady = document.fonts?.ready;
    if (fontsReady) {
      fontsReady.then(() => refreshScrollTriggers()).catch(() => {});
    }

    const settleRaf = requestAnimationFrame(() => refreshScrollTriggers());

    // Graceful jumps: recalc ScrollTrigger after hash navigation.
    const HASH_SCROLL_SETTLE_MS = 600;
    let hashRefreshTimer: number | undefined;
    const onHashChange = () => {
      // Defer: a synchronous ScrollTrigger.refresh() cancels the
      // in-flight native smooth scroll, breaking one-click nav.
      if (hashRefreshTimer) window.clearTimeout(hashRefreshTimer);
      hashRefreshTimer = window.setTimeout(
        () => refreshScrollTriggers(),
        HASH_SCROLL_SETTLE_MS,
      );
    };
    window.addEventListener("hashchange", onHashChange);

    // After layout settles, recalc; then honor an initial deep link.
    const raf = requestAnimationFrame(() => {
      refreshScrollTriggers();

      const hash = window.location.hash;
      if (hash) {
        const id = decodeURIComponent(hash.slice(1));
        document.getElementById(id)?.scrollIntoView({ block: "start" });
        // Defer recalc until smooth scrolling has settled (see above).
        window.setTimeout(() => refreshScrollTriggers(), HASH_SCROLL_SETTLE_MS);
      }

      // Safety net: any reveal element without reveal machinery attached
      // must not be left hidden.
      const triggers = ScrollTrigger.getAll();
      revealEls.forEach((el) => {
        const hasTrigger = triggers.some((t) => t.trigger === el);
        const hasTween = gsap.getTweensOf(el).length > 0;
        if (!hasTrigger && !hasTween) {
          gsap.set(el, { opacity: 1, clearProps: "opacity,transform" });
        }
      });
    });

    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(settleRaf);
      if (hashRefreshTimer) window.clearTimeout(hashRefreshTimer);
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener("load", onWindowLoad);
      images.forEach((img) => {
        img.removeEventListener("load", onImageSettled);
        img.removeEventListener("error", onImageSettled);
      });
      cleanupTransition();
      cleanupSkillsEntrance();
      cleanupReveals();
      // Leave no GSAP-applied hidden inline state behind.
      resetRevealState();
    };
  }, []);

  return (
    <>
      <main>
        <Home />

        {/* Singularity / interior */}
        <div id="singularity" className="interior">
          <div className="skills-entry-void" aria-hidden="true" />
          <Skills />
          <Work />
          <Contact />
        </div>

        {/* About / separate environment (not inside the singularity) */}
        <About />
      </main>

      <BottomDock />
    </>
  );
}
