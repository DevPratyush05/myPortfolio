/**
 * Work / projects content (typed).
 *
 * TEMPORARY DEMO DATA
 *
 * Replace everything below with your real work. Adding a project is as
 * simple as adding one object to `projects`. Each entry needs:
 *   - `title`       project name
 *   - `image`       local screenshot/preview under public/ (here: SVGs)
 *   - `technologies` 2–3 relevant technology stacks
 *   - `githubUrl`   replace `#` with a real repository URL
 *   - `liveUrl`     replace `#` with a real live/demo URL
 *   - `imageAlt`    optional accessible description of the screenshot
 *
 * `PLACEHOLDER_HREF` (`#`) marks no-op placeholder links; ProjectCard
 * prevents navigation for them and lets real URLs work once provided.
 */

/** No-op placeholder href for not-yet-connected project links. */
export const PLACEHOLDER_HREF = "#";

/** Small section-level note flagging temporary demo content. */
export const projectsDemoNote =
  "Demo projects — temporary showcase, not real completed work.";

export interface Project {
  /** project name */
  title: string;
  /** screenshot/preview path under public/, e.g. /images/projects/foo.svg */
  image: string;
  /** optional accessible description; defaults to `<title> screenshot` */
  imageAlt?: string;
  /** 2–3 relevant technology stacks */
  technologies: string[];
  /** placeholder GitHub repo URL; replace with a real URL */
  githubUrl: string;
  /** placeholder live/demo URL; replace with a real URL */
  liveUrl: string;
}

// PLACEHOLDER / DEMO data — fictional; replace with real projects.
export const projects: Project[] = [
  {
    title: "Meridian",
    image: "/images/projects/meridian.svg",
    imageAlt:
      "Meridian SaaS analytics dashboard with KPI cards, an area chart, and an activity list",
    technologies: ["React", "TypeScript", "PostgreSQL"],
    githubUrl: PLACEHOLDER_HREF,
    liveUrl: PLACEHOLDER_HREF,
  },
  {
    title: "Ledgerly",
    image: "/images/projects/ledgerly.svg",
    imageAlt:
      "Ledgerly fintech app showing a balance card, spending chart, and recent transactions",
    technologies: ["Next.js", "TypeScript", "Stripe"],
    githubUrl: PLACEHOLDER_HREF,
    liveUrl: PLACEHOLDER_HREF,
  },
  {
    title: "Lumen",
    image: "/images/projects/lumen.svg",
    imageAlt:
      "Lumen AI productivity tool with a prompt box, generated outline, and suggestion cards",
    technologies: ["React", "TypeScript", "OpenAI API"],
    githubUrl: PLACEHOLDER_HREF,
    liveUrl: PLACEHOLDER_HREF,
  },
  {
    title: "Bazaar",
    image: "/images/projects/bazaar.svg",
    imageAlt:
      "Bazaar e-commerce storefront with a header, filters, and a grid of product cards",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    githubUrl: PLACEHOLDER_HREF,
    liveUrl: PLACEHOLDER_HREF,
  },
  {
    title: "Signal",
    image: "/images/projects/signal.svg",
    imageAlt:
      "Signal product-analytics dashboard with bar chart, trend line, and a breakdown donut",
    technologies: ["TypeScript", "D3.js", "PostgreSQL"],
    githubUrl: PLACEHOLDER_HREF,
    liveUrl: PLACEHOLDER_HREF,
  },
  {
    title: "Relay",
    image: "/images/projects/relay.svg",
    imageAlt:
      "Relay developer utility: API client with request builder, method tabs, and a JSON response view",
    technologies: ["React", "TypeScript", "Vite"],
    githubUrl: PLACEHOLDER_HREF,
    liveUrl: PLACEHOLDER_HREF,
  },
  {
    title: "Flowboard",
    image: "/images/projects/flowboard.svg",
    imageAlt:
      "Flowboard productivity kanban with Backlog, In progress, and Done columns of task cards",
    technologies: ["React", "TypeScript", "Tailwind CSS"],
    githubUrl: PLACEHOLDER_HREF,
    liveUrl: PLACEHOLDER_HREF,
  },
  {
    title: "Commons",
    image: "/images/projects/commons.svg",
    imageAlt:
      "Commons social community feed with a profile header and posts with likes and replies",
    technologies: ["React", "TypeScript", "Node.js"],
    githubUrl: PLACEHOLDER_HREF,
    liveUrl: PLACEHOLDER_HREF,
  },
  {
    title: "Atlas",
    image: "/images/projects/atlas.svg",
    imageAlt:
      "Atlas modern web app with a hero headline, navigation, and a feature card grid",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    githubUrl: PLACEHOLDER_HREF,
    liveUrl: PLACEHOLDER_HREF,
  },
];
