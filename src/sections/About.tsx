import { SectionHeading } from "../components/SectionHeading";
import { site } from "../data/site";

/**
 * About / separate environment.
 *
 * NOT inside the singularity. Quiet deep-navy/blue cosmic environment,
 * portrait placeholder, personal introduction. No fabricated
 * biography. Portrait is a placeholder until a real image is added.
 */
export function About() {
  return (
    <section id="about" className="about" aria-labelledby="about-title" data-reveal>
      <div className="about__inner">
        <div className="about__portrait-wrap">
          {/* Image placeholder; no image uploaded. */}
          <div
            className="about__portrait about__portrait--empty"
            role="img"
            aria-label={`Portrait of ${site.name} (placeholder)`}
          >
            <span aria-hidden="true">Portrait placeholder</span>
          </div>
        </div>

        <div className="about__content">
          <SectionHeading eyebrow="About" title={site.name} id="about-title" />
          <p className="about__role">{site.role}</p>
          {site.about.map((paragraph, i) => (
            <p className="about__intro" key={i}>
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
