import type { Project } from "../data/projects";
import { TechIcon } from "./TechIcon";

/**
 * Project card.
 *
 * Explains purpose, owner's contribution, technologies, and genuine
 * source/live links. Semantic, readable, keyboard accessible. No
 * invented content.
 */
export function ProjectCard({ project }: { project: Project }) {
  const {
    title,
    description,
    contribution,
    technologies,
    sourceUrl,
    liveUrl,
    image,
    featured,
    year,
  } = project;

  return (
    <article
      className={`project-card${featured ? " project-card--featured" : ""}`}
    >
      <div className="project-card__media">
        {image ? (
          <img src={image} alt="" loading="lazy" />
        ) : (
          /* attractive preview area; placeholder, no fabricated screenshot */
          <div className="project-card__media-placeholder" aria-hidden="true">
            <span className="project-card__media-label">Preview</span>
            {technologies[0] ? <TechIcon name={technologies[0]} size={22} /> : null}
          </div>
        )}
      </div>

      <div className="project-card__body">
        <div className="project-card__head">
          <h3 className="project-card__title">{title}</h3>
          {featured ? <span className="project-card__badge">Featured</span> : null}
          {year ? <span className="project-card__year">{year}</span> : null}
        </div>

        <p className="project-card__description">{description}</p>

        <p className="project-card__contribution">
          <span className="project-card__label">Contribution</span>
          {contribution}
        </p>

        {technologies.length > 0 ? (
          <ul className="project-card__tags" aria-label="Technologies">
            {technologies.map((t) => (
              <li key={t} className="project-card__tag">
                {t}
              </li>
            ))}
          </ul>
        ) : null}

        {(sourceUrl || liveUrl) && (
          <div className="project-card__links">
            {liveUrl ? (
              <a
                className="project-card__link"
                href={liveUrl}
                rel="noreferrer noopener"
                target="_blank"
              >
                Live
              </a>
            ) : null}
            {sourceUrl ? (
              <a
                className="project-card__link"
                href={sourceUrl}
                rel="noreferrer noopener"
                target="_blank"
              >
                Source
              </a>
            ) : null}
          </div>
        )}
      </div>
    </article>
  );
}
