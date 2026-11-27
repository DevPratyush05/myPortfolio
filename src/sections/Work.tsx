import { ProjectCard } from "../components/ProjectCard";
import { SectionHeading } from "../components/SectionHeading";
import { projects, projectsDemoNote } from "../data/projects";

/**
 * Singularity / interior — Work gallery.
 *
 * Premium three-column masonry of image-first cards. Typed project data
 * (`src/data/projects.ts`); adding a project = one object in the array.
 * Currently nine clearly-labeled temporary demo projects.
 */
export function Work() {
  return (
    <section
      id="work"
      className="interior-section"
      aria-labelledby="work-title"
      data-reveal
    >
      <SectionHeading
        title="Work"
        id="work-title"
        description={projectsDemoNote}
      />

      <ul className="project-grid" role="list">
        {projects.map((project) => (
          <li key={project.title} className="project-grid__cell">
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </section>
  );
}
