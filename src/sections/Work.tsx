import { SectionHeading } from "../components/SectionHeading";

/**
 * Singularity / interior — Work.
 *
 * The full work gallery (typed project data + cards, intentional
 * asymmetry, tech tags, real links) arrives in Milestone 4. For now,
 * structure only; no fabricated projects.
 */
export function Work() {
  return (
    <section id="work" className="interior-section" aria-labelledby="work-title" data-reveal>
      <SectionHeading
        eyebrow="Inside the singularity"
        title="Work"
        id="work-title"
        description="TODO: substantial projects first, then supporting projects."
      />
      {/* TODO(owner): add genuine projects in src/data/projects.ts. Milestone 4. */}
      <p className="interior-note">TODO: project gallery (no invented projects).</p>
    </section>
  );
}
