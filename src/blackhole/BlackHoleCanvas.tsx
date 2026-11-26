import { useEffect, useRef, useState } from "react";

import { BlackHoleScene } from "./BlackHoleScene";
import { BlackHoleFallback } from "./BlackHoleFallback";

/**
 * React mount for the black-hole scene.
 *
 * Thin wrapper only: all Three.js lifecycle lives in `BlackHoleScene`.
 * Safe under React StrictMode remounts (init/cleanup are idempotent).
 * The canvas is decorative (`aria-hidden`); page content stays
 * accessible. If the renderer cannot initialize, a deliberate,
 * non-blank fallback is shown.
 */
export function BlackHoleCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;
    const scene = new BlackHoleScene(container);

    scene
      .init()
      .then(() => {
        if (cancelled) scene.dispose();
      })
      .catch((err: unknown) => {
        console.error("Black-hole scene failed to initialize:", err);
        scene.dispose();
        if (!cancelled) setFailed(true);
      });

    return () => {
      cancelled = true;
      scene.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="blackhole-canvas"
      aria-hidden={!failed}
    >
      {failed ? <BlackHoleFallback /> : null}
    </div>
  );
}
