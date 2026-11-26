import { SectionHeading } from "../components/SectionHeading";
import { skills, skillsTodo } from "../data/skills";

/**
 * Singularity / interior — Skills.
 */
export function Skills() {
  return (
    <section id="skills" className="interior-section" aria-labelledby="skills-title" data-reveal>
      <SectionHeading
        eyebrow="Inside the singularity"
        title="Skills"
        id="skills-title"
        description="TODO: a short, true introduction to your skills."
      />

      {skills.length === 0 ? (
        <p className="interior-note">{skillsTodo}</p>
      ) : (
        <ul className="skill-grid">
          {skills.map((category) => (
            <li key={category.name} className="skill-card">
              <h3 className="skill-card__name">{category.name}</h3>
              <ul className="skill-card__list">
                {category.skills.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
