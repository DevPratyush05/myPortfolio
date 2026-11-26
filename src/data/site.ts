/**
 * Site identity + links.
 *
 * Content integrity: represent the real owner. Nothing here is
 * invented. Fields marked TODO must be filled with owner-supplied
 * details; no external URLs are guessed. `socials` stays empty until
 * genuine links are supplied.
 */

export interface SocialLink {
  /** visible/accessible label, e.g. "GitHub" */
  label: string;
  /** genuine URL supplied by the owner */
  href: string;
}

export interface SiteContent {
  /** real owner name */
  name: string;
  /** short role / tagline */
  role: string;
  /** one-line intro */
  intro: string;
  /** documented resume location (see AGENTS §7); file must be added to public/ */
  resumePath: string;
  /** genuine social/contact links; empty until supplied */
  socials: SocialLink[];
}

export const site: SiteContent = {
  // TODO(owner): replace with your real name.
  name: "TODO: your name",
  // TODO(owner): replace with your real role / tagline.
  role: "TODO: your role",
  // TODO(owner): replace with a genuine one-line introduction. No
  // fabricated biography.
  intro: "TODO: a short, true introduction.",
  // TODO(owner): add your resume to public/resume.pdf.
  resumePath: "/resume.pdf",
  // TODO(owner): add genuine social/contact links (no invented URLs).
  socials: [],
};
