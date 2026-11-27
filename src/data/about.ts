/**
 * About page content.
 */
import portraitImage from "../assets/myPortrait.jpeg";

export interface AboutEducation {
  title: string;
  degree: string;
  institution: string;
  university: string;
  dates: string;
  note?: string;
}

export interface AboutSection {
  /** section title */
  title: string;
  /** one or more paragraphs */
  paragraphs: string[];
  todo?: string;
}

export interface AboutPortrait {
  /** image URL/path; Vite-bundled import from src/assets */
  src: string;
  alt: string;
  objectPosition: string;
  caption: string;
}

export interface AboutContent {
  name: string;
  eyebrow: string;
  headline: string[];
  intro: string[];
  education: AboutEducation;
  journey: AboutSection;
  approach: AboutSection;
  exploring: AboutSection;
  closing: string;
  portrait: AboutPortrait;
}

export const aboutContent: AboutContent = {
  name: "Pratyush Sinha",
  eyebrow: "About",

  // Opening headline.
  headline: [
    "Curious by nature.",
    "Engineer by practice.",
    "Always exploring what comes next.",
  ],

  // Personal introduction — who I am.
  intro: [
    "I'm an Information Technology engineering student with a curiosity for technology and a constant desire to understand how things work.",
    "I enjoy exploring ideas, experimenting with different technologies, and turning concepts into functional digital experiences.",
    "I'm particularly interested in full-stack web & app development, software engineering, and the possibilities that emerge when creativity meets technology.",
  ],

  // Education.
  education: {
    title: "My Education",
    degree: "Bachelor of Technology — Information Technology",
    institution: "St. Thomas College of Engineering & Technology",
    university: "Maulana Abul Kalam Azad University of Technology (MAKAUT)",
    dates: "2024 – 2028",
    note: "Beyond the curriculum, I enjoy applying what I learn through personal projects, experimentation, and practical development.",
  },

  // My journey into programming and development.
  journey: {
    title: "My journey into programming and development",
    paragraphs: [
      "My journey into programming and development is rooted in curiosity. I want to understand how things work, so I learn by building — starting small, experimenting, and improving as I go.",
      "As an Information Technology engineering student, I'm turning that curiosity into practice. Personal projects, experimentation, and hands-on development are where I connect what I learn with real, working software, especially in full-stack web and app development.",
    ],
  },

  // My approach to learning and building things.
  approach: {
    title: "My approach to learning and building",
    paragraphs: [
      "I learn by doing. Small, focused projects let me try an idea, see what breaks, understand why, and make it better — that loop teaches me more than reading alone.",
      "I value clear foundations underneath the interesting parts: data structures, algorithms, and solid software engineering. And I like tinkering on ideas that are just for fun, experimenting with new tools, and constantly getting better.",
    ],
  },

  // What I'm exploring now.
  exploring: {
    title: "What I'm exploring now",
    paragraphs: [
      "I'm currently strengthening my foundations in data structures, algorithms, and software engineering while continuing to explore full-stack development.",
      "I'm also exploring how AI can be integrated into practical software products, and how thoughtful engineering can turn ambitious ideas into useful tools.",
    ],
  },

  // Memorable closing line.
  closing:
    "The more I learn, the more I realize how much there is left to explore.",

  portrait: {
    // Easy to update: replace the file at src/assets/myPortrait.jpeg,
    // or point `src` at another bundled image / public path.
    src: portraitImage,
    alt: "Portrait of Pratyush Sinha",
    // Crop tuning for object-fit: cover (CSS).
    objectPosition: "50% 22%",
    caption: "Pratyush Sinha",
  },
};
