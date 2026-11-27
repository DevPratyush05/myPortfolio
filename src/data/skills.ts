/**
 * Skills content.
 *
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
