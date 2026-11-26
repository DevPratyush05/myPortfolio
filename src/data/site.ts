/**
 * Site identity + links.
 *
 * Content integrity: represent the real owner. Only owner-supplied
 * details are used. `about` is written in the owner's voice from the
 * supplied bio (no fabricated employers, metrics, awards, or claims).
 * Portrait remains a placeholder (no image uploaded). Personal
 * TODO-marked items can be refined by the owner.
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
  /** short role */
  role: string;
  /** status badge, e.g. availability */
  statusBadge: string;
  /** short intro / hero bio */
  intro: string;
  /** longer personal introduction paragraphs (About) */
  about: string[];
  /** documented resume location; file lives in public/ */
  resumePath: string;
  /** genuine contact email */
  email: string;
  /** genuine social links */
  socials: SocialLink[];
  /** contact form endpoint (owner-supplied); no form built here */
  contactFormEndpoint: string;
  /** optional portrait; placeholder until owner adds an image */
  portraitPath?: string;
}

export const site: SiteContent = {
  name: "Pratyush Sinha",
  role: "Full-Stack Developer",
  statusBadge: "Available for Freelance",
  intro:
    "Software developer, passionate about full-stack web & app development. I build exceptional digital experiences that are fast, accessible, and visually appealing.",
  // Personal introduction in the owner's voice; no fabricated facts.
  about: [
    "Hey, I'm Pratyush Sinha — a full-stack developer who loves building end-to-end digital experiences, from a clean, accessible interface to the reliable logic humming behind it. What started as curiosity has grown into a habit of shipping things that actually work, and care about how they feel to use.",
    "When I'm not writing code, I'm usually experimenting with new tools and frameworks, learning by building small side projects, and tinkering on ideas that are just for fun. For me, software isn't just about writing code — it's about constantly getting better and finding simpler, more delightful ways to create value.",
  ],
  // Resume lives in public/resume.pdf (also available at public/Resume.pdf).
  resumePath: "/resume.pdf",
  email: "psinha20005@gmail.com",
  socials: [
    { label: "Email", href: "mailto:psinha20005@gmail.com" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/pratyush--sinha/",
    },
    { label: "GitHub", href: "https://github.com/DevPratyush05" },
    { label: "Twitter", href: "https://x.com/PratyushN5" },
    { label: "Instagram", href: "https://www.instagram.com/i_pratyush.s/" },
  ],
  contactFormEndpoint: "https://formspree.io/f/xeozbkve",
  // No portrait uploaded; placeholder is rendered. Add a real image to
  // public/images/portrait.webp and set this path when ready.
  portraitPath: undefined,
};
