/**
 * Work / projects content (typed).
 *
 * Content integrity: never invent titles, descriptions, contributions,
 * technologies, metrics, or links. Only genuine, owner-supplied data is
 * rendered; absent content is a clearly labeled TODO. Source/live links
 * must be real. Screenshots live in public/images/projects.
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

// TODO(owner): supply genuine projects. A few substantial `featured`
// projects first, then supporting projects. No invented entries.
export const projects: Project[] = [];

export const projectsTodo =
  "TODO: add genuine projects (purpose, contribution, technologies, real links).";
