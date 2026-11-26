import { ProjectCard } from "../components/ProjectCard";
import { SectionHeading } from "../components/SectionHeading";
import { projects, projectsTodo } from "../data/projects";

/**
 * Singularity / interior — Work gallery.
 *
 * Typed project data + cards. Intentional asymmetry; a few substantial
 * `featured` projects first, then supporting projects. Technology tags
 * + genuine source/live links.
 *
 * Currently PLACEHOLDER / EXAMPLE data (clearly labeled); owner will
 * replace with real projects. No invented projects/metrics/links.
 */
export function Work() {
  // featured (substantial) first, then supporting
  const ordered = [...projects].sort(
    (a, b) => Number(b.featured ?? false) - Number(a.featured ?? false),
  );

  return (
    <section id="work" className="interior-section" aria-labelledby="work-title" data-reveal>
      <SectionHeading
        eyebrow="Inside the singularity"
        title="Work"
        id="work-title"
        description="A few substantial projects first, then supporting work."
      />

      {ordered.length === 0 ? (
        <p className="interior-note">{projectsTodo}</p>
      ) : (
        <>
          {/* PLACEHOLDER/EXAMPLE data; replace with your real projects. */}
          <p className="interior-note" style={{ marginBottom: "1.25rem" }}>
            {projectsTodo}
          </p>
          <ul className="project-grid" role="list">
            {ordered.map((project) => (
              <li key={project.title} className="project-grid__cell">
                <ProjectCard project={project} />
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
