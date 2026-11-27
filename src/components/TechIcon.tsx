import type { ReactNode } from "react";
import { Code } from "lucide-react";

interface TechGlyph {
  color: string;
  /** simplified recognizable inline svg body (24x24) */
  svg?: ReactNode;
  /** 1-2 char monogram fallback */
  mono?: string;
}

const KEY = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

// Brand colors + simplified recognizable glyphs.
const TECH: Record<string, TechGlyph> = {
  javascript: { color: "#F7DF1E", mono: "JS" },
  typescript: { color: "#3178C6", mono: "TS" },
  reactjs: { color: "#61DAFB", mono: undefined, svg: <ReactAtom /> },
  react: { color: "#61DAFB", mono: undefined, svg: <ReactAtom /> },
  nodejs: { color: "#339933", mono: "JS", svg: <NodeGlyph /> },
  node: { color: "#339933", mono: "JS", svg: <NodeGlyph /> },
  expressjs: { color: "#E4E4E7", mono: "Ex" },
  express: { color: "#E4E4E7", mono: "Ex" },
  python: { color: "#3776AB", mono: "Py" },
  java: { color: "#E76F00", mono: undefined, svg: <JavaCup /> }, // coffee tone
  clanguage: { color: "#03599C", mono: "C" },
  c: { color: "#03599C", mono: "C" },
  html5css3: { color: "#E34F26", mono: "<>", svg: <HtmlGlyph /> },
  html5: { color: "#E34F26", mono: "<>", svg: <HtmlGlyph /> },
  html: { color: "#E34F26", mono: "<>", svg: <HtmlGlyph /> },
  css3: { color: "#1572B6", mono: "CSS" },
  css: { color: "#1572B6", mono: "CSS" },
  tailwindcss: { color: "#38BDF8", mono: undefined, svg: <TailwindGlyph /> },
  tailwind: { color: "#38BDF8", mono: undefined, svg: <TailwindGlyph /> },
  mongodb: { color: "#47A248", mono: undefined, svg: <MongoLeaf /> },
  mysql: { color: "#4479A1", mono: "My" },
  gitgithub: { color: "#F4F4F5", mono: undefined, svg: <GitGlyph /> },
  git: { color: "#F05032", mono: undefined, svg: <GitGlyph color="#F05032" /> },
  github: { color: "#F4F4F5", mono: undefined, svg: <GitGlyph /> },
  restfulapis: { color: "#38BDF8", mono: "API" },
  restapidesign: { color: "#38BDF8", mono: "API" },
  restful: { color: "#38BDF8", mono: "API" },
  rest: { color: "#38BDF8", mono: "API" },
  jwtbcryptjs: { color: "#8250DF", mono: "JWT" },
  jwt: { color: "#8250DF", mono: "JWT" },
  bcryptjs: { color: "#8250DF", mono: "bc" },
  multer: { color: "#E4E4E7", mono: "Mu" },
  vite: { color: "#646CFF", mono: undefined, svg: <ViteGlyph /> },
  threejs: { color: "#F4F4F5", mono: undefined, svg: <ThreeGlyph /> },
  gsap: { color: "#88CE02", mono: "G" },
  webgpu: { color: "#8B5CF6", mono: "GPU" },
  responsivedesign: { color: "#94A3B8", mono: undefined },
  accessibilitya11y: { color: "#4ADE80", mono: "a11y" },
  a11y: { color: "#4ADE80", mono: "a11y" },
  authentication: { color: "#8250DF", mono: "auth" },
};

function ReactAtom() {
  return (
    <>
      <circle cx="12" cy="12" r="2.1" fill="currentColor" />
      <g fill="none" stroke="currentColor" strokeWidth="1.4">
        <ellipse cx="12" cy="12" rx="10" ry="4.2" />
        <ellipse
          cx="12"
          cy="12"
          rx="10"
          ry="4.2"
          transform="rotate(60 12 12)"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="10"
          ry="4.2"
          transform="rotate(120 12 12)"
        />
      </g>
    </>
  );
}
function NodeGlyph() {
  return (
    <path
      d="M12 2.2 21 7v10l-9 4.8L3 17V7l9-4.8Zm0 2.3L5.2 7.7v8.6l6.8 3.6 6.8-3.6V7.7L12 4.5Z"
      fill="currentColor"
    />
  );
}
function JavaCup() {
  return (
    <path
      d="M6.5 9h9v6.2a3.5 3.5 0 0 1-3.5 3.5h-2a3.5 3.5 0 0 1-3.5-3.5V9Zm9 .8h1.8a2 2 0 0 1 0 4h-1.7v-1.3h1.5a.7.7 0 0 0 0-1.4h-1.6V9.8ZM5.5 19h11v1.8h-11V19Zm1.3-12h1.4c.5-1 .3-1.8 0-2.6h1.3c.5 1.2.4 2.3-.2 3.3h.2c.4 0 .7.3.7.7v.6H6.8v-.6c0-.4.3-.7.7-.7h.3Z"
      fill="currentColor"
    />
  );
}
function HtmlGlyph() {
  return (
    <path
      d="M3 2.5h18L19.4 19 12 21.5 4.6 19 3 2.5Zm3.9 3.2.2 2h9.6l-.3 3H8.4l-.1 2h6.1l-.3 3.1-2.6.8-2.6-.8-.2-2H6.4l.3 3.4 5.3 1.5 5.3-1.5 1.1-12.4H6.9Z"
      fill="currentColor"
    />
  );
}
function TailwindGlyph() {
  return (
    <path
      d="M12 5.5c-2.6 0-4.2 1.3-4.8 3.9 1-1.3 2.1-1.8 3.4-1.5.7.2 1.2.7 1.8 1.3.9 1 2 2.2 4.3 2.2 2.6 0 4.2-1.3 4.8-3.9-1 1.3-2.1 1.8-3.4 1.5-.7-.2-1.2-.7-1.8-1.3C15 6.7 13.9 5.5 12 5.5ZM7.2 11.4c-2.6 0-4.2 1.3-4.8 3.9 1-1.3 2.1-1.8 3.4-1.5.7.2 1.2.7 1.8 1.3.9 1 2 2.2 4.3 2.2 2.6 0 4.2-1.3 4.8-3.9-1 1.3-2.1 1.8-3.4 1.5-.7-.2-1.2-.7-1.8-1.3-.9-1-2-2.2-4.3-2.2Z"
      fill="currentColor"
    />
  );
}
function MongoLeaf() {
  return (
    <path
      d="M12 2.5c3.2 3.4 4.6 6.8 4.6 9.8 0 3.3-1.9 5.7-4.6 7.2-2.7-1.5-4.6-3.9-4.6-7.2 0-3 1.4-6.4 4.6-9.8Zm0 5v11.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
    />
  );
}
function GitGlyph({ color = "currentColor" }: { color?: string }) {
  return (
    <path
      fill={color}
      d="M12 2.2 21.8 12 12 21.8 2.2 12 12 2.2Zm-1 5.3v3.2H8.6v1.7H11v3.2h1.7v-3.2h2.4v-1.7h-2.4V7.5H11Z"
    />
  );
}
function ViteGlyph() {
  return (
    <>
      <path
        d="M22.3 4.6 12.9 21.6l-1.4-3.5 5.5-11.7-3.4.8L5.6 3.2 22.3 4.6Z"
        fill="#FFD62E"
      />
      <path d="M3 3.3 7.6 4l4.4 12.7L8.9 16 3 3.3Z" fill="currentColor" />
    </>
  );
}
function ThreeGlyph() {
  return (
    <path
      d="M12 2.5 3 7v10l9 4.5 9-4.5V7l-9-4.5Zm0 2.2L18.8 7.8 12 11.1 5.2 7.8 12 4.7ZM4.7 9.4l6.5 3.3v7.4l-6.5-3.2V9.4Zm14.6 0v7.5l-6.5 3.2v-7.4l6.5-3.3Z"
      fill="currentColor"
    />
  );
}

export function TechIcon({ name, size = 16 }: { name: string; size?: number }) {
  const key = KEY(name);
  const glyph = TECH[key];
  const color = glyph?.color ?? "#94A3B8";

  return (
    <span
      className="tech-icon"
      style={{ color }}
      aria-hidden="true"
      title={name}
    >
      {glyph?.svg ? (
        <svg width={size} height={size} viewBox="0 0 24 24" focusable="false">
          {glyph.svg}
        </svg>
      ) : glyph?.mono ? (
        <svg width={size} height={size} viewBox="0 0 24 24" focusable="false">
          <Mono mono={glyph.mono} color={color} />
        </svg>
      ) : (
        // recognizable generic fallback
        <Code size={size} />
      )}
    </span>
  );
}

function Mono({ mono, color }: { mono: string; color: string }) {
  return (
    <g>
      <rect
        x="1.5"
        y="1.5"
        width="21"
        height="21"
        rx="5"
        fill={color}
        fillOpacity="0.12"
        stroke={color}
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />
      <text
        x="12"
        y="15"
        textAnchor="middle"
        fontSize={mono.length > 3 ? "6.5" : mono.length > 2 ? "8" : "9.5"}
        fontWeight="700"
        fill={color}
        fontFamily="ui-sans-serif, system-ui, sans-serif"
      >
        {mono}
      </text>
    </g>
  );
}
