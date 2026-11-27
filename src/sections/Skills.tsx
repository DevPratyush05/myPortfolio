import { useState, type CSSProperties } from "react";

import { SectionHeading } from "../components/SectionHeading";
import { TechIcon } from "../components/TechIcon";
import { skills } from "../data/skills";

type NodePosition = {
  x: number;
  y: number;
  size: "small" | "medium" | "large";
  delay: number;
  duration: number;
  driftX: number;
  driftY: number;
};
type CustomStyle = CSSProperties &
  Record<
    "--x" | "--y" | "--delay" | "--duration" | "--drift-x" | "--drift-y",
    string
  >;

const nodePositions: NodePosition[] = [
  [13, 28, "large", 0, 15, 7, 12],
  [21, 47, "medium", -2.4, 18, -9, 8],
  [9, 55, "small", -4.1, 16, 6, -11],
  [25, 64, "small", -1.2, 20, 10, 6],
  [37, 20, "large", -3.6, 17, -8, 10],
  [45, 35, "medium", -5.2, 21, 7, -7],
  [35, 46, "medium", -0.7, 14, 11, 9],
  [56, 24, "large", -2.8, 19, -10, -8],
  [66, 35, "medium", -4.6, 16, 8, 12],
  [57, 48, "medium", -1.8, 22, -7, 6],
  [69, 53, "small", -3.3, 15, 10, -10],
  [61, 65, "small", -5.6, 18, -11, 8],
  [78, 25, "medium", -1.5, 20, 6, -12],
  [86, 39, "medium", -3.9, 16, -9, 9],
  [91, 58, "medium", -0.3, 21, 8, 7],
  [27, 76, "medium", -4.8, 17, -10, -6],
  [43, 75, "small", -2.1, 19, 11, -8],
  [51, 85, "large", -5.1, 15, -7, 12],
  [65, 80, "medium", -1.1, 22, 9, -7],
  [75, 70, "medium", -3.1, 16, -8, -10],
  [84, 78, "small", -4.3, 20, 10, 7],
  [94, 86, "small", -0.9, 18, -9, -11],
  [49, 59, "small", -5.7, 14, 7, 10],
  [73, 91, "small", -2.7, 21, -10, 6],
].map(([x, y, size, delay, duration, driftX, driftY]) => ({
  x: x as number,
  y: y as number,
  size: size as NodePosition["size"],
  delay: delay as number,
  duration: duration as number,
  driftX: driftX as number,
  driftY: driftY as number,
}));

const categoryAnchors = [
  { name: "Languages", x: 6, y: 15 },
  { name: "Frontend", x: 34, y: 8 },
  { name: "Backend", x: 56, y: 8 },
  { name: "Databases", x: 78, y: 10 },
  { name: "Tooling", x: 89, y: 72 },
  { name: "Supporting", x: 28, y: 93 },
];

// Every endpoint maps directly to the corresponding percentage-positioned node.
const edges: Array<{
  from: number;
  to: number;
  weight: "primary" | "secondary";
}> = [
  { from: 0, to: 1, weight: "primary" },
  { from: 1, to: 2, weight: "secondary" },
  { from: 2, to: 3, weight: "secondary" },
  { from: 0, to: 4, weight: "primary" },
  { from: 4, to: 5, weight: "primary" },
  { from: 5, to: 6, weight: "secondary" },
  { from: 6, to: 9, weight: "secondary" },
  { from: 5, to: 7, weight: "primary" },
  { from: 7, to: 8, weight: "primary" },
  { from: 8, to: 9, weight: "primary" },
  { from: 9, to: 10, weight: "secondary" },
  { from: 10, to: 11, weight: "secondary" },
  { from: 9, to: 22, weight: "secondary" },
  { from: 22, to: 16, weight: "secondary" },
  { from: 16, to: 17, weight: "primary" },
  { from: 8, to: 12, weight: "primary" },
  { from: 12, to: 13, weight: "secondary" },
  { from: 13, to: 14, weight: "secondary" },
  { from: 10, to: 19, weight: "primary" },
  { from: 19, to: 20, weight: "secondary" },
  { from: 20, to: 21, weight: "secondary" },
  { from: 15, to: 16, weight: "secondary" },
  { from: 17, to: 18, weight: "primary" },
  { from: 18, to: 19, weight: "primary" },
  { from: 18, to: 23, weight: "secondary" },
];

/** Visual scale and placement establish rhythm only; never proficiency. */
export function Skills() {
  const [activeNode, setActiveNode] = useState<number | null>(null);
  const nodes = skills.flatMap((category) =>
    category.skills.map((name) => ({ name, category: category.name })),
  );
  const neighbors = new Set(
    edges.flatMap((edge) =>
      edge.from === activeNode
        ? [edge.to]
        : edge.to === activeNode
          ? [edge.from]
          : [],
    ),
  );

  return (
    <section
      id="skills"
      className="interior-section"
      aria-labelledby="skills-title"
    >
      <SectionHeading
        // eyebrow="Inside the singularity"
        title="Skills"
        id="skills-title"
        description="Tools and technologies I work with."
      />
      <div className="constellation" aria-label="Technology constellation">
        <ConstellationLines activeNode={activeNode} />
        <div className="constellation__categories" aria-hidden="true">
          {categoryAnchors.map((category) => (
            <span
              key={category.name}
              className="constellation__category"
              style={
                {
                  "--x": `${category.x}%`,
                  "--y": `${category.y}%`,
                } as CustomStyle
              }
            >
              {category.name}
            </span>
          ))}
        </div>
        <ul className="constellation__nodes" aria-label="Skills by technology">
          {nodes.map((node, index) => {
            const position = nodePositions[index];
            const state =
              activeNode === index
                ? "is-active"
                : neighbors.has(index)
                  ? "is-neighbor"
                  : activeNode !== null
                    ? "is-muted"
                    : "";
            const style = {
              "--x": `${position.x}%`,
              "--y": `${position.y}%`,
              "--delay": `${position.delay}s`,
              "--duration": `${position.duration}s`,
              "--drift-x": `${position.driftX}px`,
              "--drift-y": `${position.driftY}px`,
            } as CustomStyle;
            return (
              <li
                key={node.name}
                className={`skill-node skill-node--${position.size} ${state}`}
                style={style}
              >
                <div className="skill-node__float">
                  <button
                    type="button"
                    aria-label={`${node.name} — ${node.category}`}
                    onMouseEnter={() => setActiveNode(index)}
                    onMouseLeave={() => setActiveNode(null)}
                    onFocus={() => setActiveNode(index)}
                    onBlur={() => setActiveNode(null)}
                  >
                    <TechIcon
                      name={node.name}
                      size={position.size === "large" ? 32 : 25}
                    />
                    <span className="skill-node__name">{node.name}</span>
                    <span className="sr-only">{node.category}</span>
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function ConstellationLines({ activeNode }: { activeNode: number | null }) {
  return (
    <svg
      className="constellation__lines"
      viewBox="0 0 1000 760"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {edges.map((edge, index) => {
        const from = nodePositions[edge.from];
        const to = nodePositions[edge.to];
        const active = activeNode === edge.from || activeNode === edge.to;
        return (
          <g
            key={`${edge.from}-${edge.to}`}
            className={`constellation__edge constellation__edge--${edge.weight} ${active ? "is-active" : ""}`}
          >
            <line
              x1={from.x * 10}
              y1={from.y * 7.6}
              x2={to.x * 10}
              y2={to.y * 7.6}
            />
            {active ? (
              <line
                className="constellation__signal"
                x1={from.x * 10}
                y1={from.y * 7.6}
                x2={to.x * 10}
                y2={to.y * 7.6}
                style={{ animationDelay: `${-index * 0.16}s` }}
              />
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}
