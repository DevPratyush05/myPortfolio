import { ArrowUpRight } from "lucide-react";
import type { MouseEvent } from "react";

import { PLACEHOLDER_HREF, type Project } from "../data/projects";

function isPlaceholderUrl(url: string): boolean {
  const value = url.trim();
  return value === "" || value === PLACEHOLDER_HREF || value.startsWith("#");
}

function preventPlaceholderNavigation(
  event: MouseEvent<HTMLAnchorElement>,
  url: string,
) {
  if (isPlaceholderUrl(url)) event.preventDefault();
}

/** GitHub mark — lucide-react ships no brand icon; inline SVG, no new dep. */
function GitHubIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="17"
      height="17"
      aria-hidden="true"
      focusable="false"
      fill="currentColor"
    >
      <path d="M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.04-.02-2.05-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.01 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.49 5.93.43.37.81 1.1.81 2.22 0 1.6-.01 2.9-.01 3.29 0 .32.22.7.83.58A12.01 12.01 0 0 0 24 12.5C24 5.87 18.63.5 12 .5Z" />
    </svg>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const { title, image, imageAlt, technologies, githubUrl, liveUrl } = project;

  return (
    <article className="project-card" aria-label={title}>
      <img
        className="project-card__image"
        src={image}
        alt={imageAlt ?? `${title} screenshot`}
        loading="lazy"
        decoding="async"
      />

      <div className="project-card__overlay">
        <div className="project-card__details">
          <h3 className="project-card__title">{title}</h3>
          {technologies.length > 0 ? (
            <ul className="project-card__tags" aria-label="Technologies">
              {technologies.map((tech) => (
                <li key={tech} className="project-card__tag">
                  {tech}
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <div className="project-card__links">
          <a
            className="project-card__link"
            href={githubUrl || PLACEHOLDER_HREF}
            target="_blank"
            rel="noreferrer noopener"
            title="GitHub"
            onClick={(event) => preventPlaceholderNavigation(event, githubUrl)}
          >
            <GitHubIcon />
            <span className="sr-only">{title} — view source on GitHub</span>
          </a>
          <a
            className="project-card__link"
            href={liveUrl || PLACEHOLDER_HREF}
            target="_blank"
            rel="noreferrer noopener"
            title="Live project"
            onClick={(event) => preventPlaceholderNavigation(event, liveUrl)}
          >
            <ArrowUpRight aria-hidden="true" focusable={false} size={17} />
            <span className="sr-only">{title} — open live project</span>
          </a>
        </div>
      </div>
    </article>
  );
}
