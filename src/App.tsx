import { Home } from "./sections/Home";

/**
 * High-level composition only. Sections + navigation are layered in
 * progressively per the milestone plan.
 */
export default function App() {
  return (
    <main>
      <Home />
    </main>
  );
}
