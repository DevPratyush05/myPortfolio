import { useEffect } from "react";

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

/**
 * High-level composition + animation wiring.
 *
 * Motion never gates access: sections render in DOM; transitions are
 * enhancements; reduced motion disables them; direct navigation works.
 */
export default function App() {
  useEffect(() => {
    const cleanupTransition = setupHomeTransition();
    const cleanupReveals = setupSectionReveals();

    // Graceful jumps: recalc ScrollTrigger after hash navigation.
    const onHashChange = () => refreshScrollTriggers();
    window.addEventListener("hashchange", onHashChange);

    // After layout settles, recalc; then honor an initial deep link.
    const raf = requestAnimationFrame(() => {
      refreshScrollTriggers();
      const hash = window.location.hash;
      if (hash) {
        const id = decodeURIComponent(hash.slice(1));
        document.getElementById(id)?.scrollIntoView({ block: "start" });
        refreshScrollTriggers();
      }
    });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("hashchange", onHashChange);
      cleanupTransition();
      cleanupReveals();
    };
  }, []);

  return (
    <>
      <main>
        <Home />

        {/* Singularity / interior */}
        <div id="singularity" className="interior">
          <Skills />
          <Work />
          <Contact />
        </div>

        {/* About / separate environment (not inside the singularity) */}
        <About />
      </main>

      <BottomDock />

      {/* one-time Home -> interior transition veil (decorative) */}
      <div id="transition-veil" className="transition-veil" aria-hidden="true" />
    </>
  );
}
