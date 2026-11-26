/**
 * Work / projects content (typed).
 *
 * The task asks for PLACEHOLDER + EXAMPLE data to fill the Work
 * gallery; these are NOT real projects. Everything is clearly labeled
 * `EXAMPLE / PLACEHOLDER`. No invented titles/links/metrics; no
 * source/live URLs or images are added. Owner will replace with real
 * projects (purpose, contribution, technologies, genuine links,
 * screenshots in public/images/projects). Keep `featured` ordering.
 */

export interface Project {
  /** project title */
  title: string;
  /** purpose — what it is / what problem it solves */
  description: string;
  /** owner's contribution / role */
  contribution: string;
  /** technologies used */
  technologies: string[];
  /** genuine source repository URL, if any */
  sourceUrl?: string;
  /** genuine live/demo URL, if any */
  liveUrl?: string;
  /** screenshot path under public/, e.g. /images/projects/foo.webp */
  image?: string;
  /** featured (substantial) projects first */
  featured?: boolean;
  /** optional year / context */
  year?: string;
}

// PLACEHOLDER / EXAMPLE data — replace with real projects.
export const projects: Project[] = [
  {
    title: "EXAMPLE — Featured Project Title",
    description:
      "PLACEHOLDER: a short, true description of the project's purpose and the problem it solves.",
    contribution:
      "PLACEHOLDER: your specific contribution / role on this project.",
    technologies: ["React.js", "TypeScript", "Node.js", "MongoDB"],
    featured: true,
    year: "EXAMPLE",
    // No links/image invented. Add genuine sourceUrl/liveUrl + screenshot.
  },
  {
    title: "EXAMPLE — Full-Stack App",
    description:
      "PLACEHOLDER: describe what this application does and why it matters.",
    contribution: "PLACEHOLDER: what you built and owned.",
    technologies: ["Node.js", "Express.js", "RESTful APIs", "MySQL"],
    year: "EXAMPLE",
  },
  {
    title: "EXAMPLE — Supporting Project",
    description:
      "PLACEHOLDER: a concise description of a smaller supporting project.",
    contribution: "PLACEHOLDER: your contribution.",
    technologies: ["JavaScript", "HTML5 & CSS3", "Git & GitHub"],
    year: "EXAMPLE",
  },
];

export const projectsTodo =
  "PLACEHOLDER/EXAMPLE projects — replace with your real work.";
