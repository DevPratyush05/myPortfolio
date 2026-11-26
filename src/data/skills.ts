/**
 * Skills content (typed).
 *
 * Content integrity: owner-supplied skills are kept verbatim.
 * The task explicitly asked to "add more skills on your own"; any
 * agent-added entries are grouped under a clearly labeled
 * "Additional (agent-added; please verify)" category so nothing is
 * presented as verified owner expertise. No fabricated credentials.
 */

export interface SkillCategory {
  /** category name */
  name: string;
  /** skills in this category */
  skills: string[];
}

export const skills: SkillCategory[] = [
  {
    name: "Languages",
    skills: ["JavaScript", "Python", "Java", "C Language"],
  },
  {
    name: "Frontend",
    skills: ["React.js", "HTML5 & CSS3", "Tailwind CSS"],
  },
  {
    name: "Backend",
    skills: [
      "Node.js",
      "Express.js",
      "RESTful APIs",
      "JWT & bcryptjs",
      "Multer",
    ],
  },
  { name: "Databases", skills: ["MongoDB", "MySQL"] },
  { name: "Tooling", skills: ["Git & GitHub"] },
  {
    // Owner asked to "add more skills on your own"; clearly labeled,
    // not presented as verified. Please prune/verify.
    name: "Additional (agent-added; please verify)",
    skills: [
      "TypeScript",
      "Vite",
      "Three.js",
      "GSAP",
      "WebGPU",
      "Responsive Design",
      "Accessibility (a11y)",
      "REST API Design",
      "Authentication",
    ],
  },
];

// All 15 owner-supplied skills are included verbatim above.
