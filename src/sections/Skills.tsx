import { SectionHeading } from "../components/SectionHeading";
import { TechIcon } from "../components/TechIcon";
import { skills } from "../data/skills";

/**
 * Singularity / interior — Skills.
 *
 * Owner-supplied skills organized by category; agent-added extras are
 * clearly labeled. No fabricated credentials.
 */
export function Skills() {
  return (
    <section id="skills" className="interior-section" aria-labelledby="skills-title" data-reveal>
      <SectionHeading
        eyebrow="Inside the singularity"
        title="Skills"
        id="skills-title"
        description="Tools and technologies I work with."
      />

      <ul className="skill-grid">
        {skills.map((category) => (
          <li key={category.name} className="skill-card">
            <h3 className="skill-card__name">{category.name}</h3>
            <ul className="skill-card__list">
              {category.skills.map((s) => (
                <li key={s} className="skill-item">
                  <TechIcon name={s} />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
}
