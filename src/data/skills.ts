/**
 * Skills content (typed).
 *
 * Content integrity: never invent skills. Supplied categories/skills
 * are rendered; absent content is a clearly labeled TODO.
 */

export interface SkillCategory {
  /** category name, e.g. "Frontend" */
  name: string;
  /** genuine skills in this category */
  skills: string[];
}

// TODO(owner): supply genuine skill categories + skills.
export const skills: SkillCategory[] = [];

export const skillsTodo =
  "TODO: add genuine skill categories (no invented skills).";
