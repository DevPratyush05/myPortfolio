import { BlackHoleCanvas } from "../blackhole/BlackHoleCanvas";

/**
 * Home / exterior.
 *
 * Visitor begins outside the black hole. The supplied scene renders
 * behind content. Welcome/identity content + navigation arrive in
 * Milestone 2; the black-hole layer is kept isolated here.
 */
export function Home() {
  return (
    <section id="home" className="home" aria-label="Home">
      <BlackHoleCanvas />
    </section>
  );
}
