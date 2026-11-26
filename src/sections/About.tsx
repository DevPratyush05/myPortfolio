import { SectionHeading } from "../components/SectionHeading";
import { site } from "../data/site";

/**
 * About / separate environment.
 *
 * NOT inside the singularity. Quiet deep-navy/blue cosmic environment,
 * portrait, personal introduction. No fabricated biography. Portrait is
 * a clearly labeled TODO until a real image is supplied at
 * public/images/portrait.webp.
 */
export function About() {
  return (
    <section id="about" className="about" aria-labelledby="about-title" data-reveal>
      <div className="about__inner">
        <div className="about__portrait-wrap">
          {/* TODO(owner): add public/images/portrait.webp and render <img> */}
          <div
            className="about__portrait about__portrait--empty"
            role="img"
            aria-label={`Portrait of ${site.name} (TODO)`}
          >
            <span aria-hidden="true">Portrait TODO</span>
          </div>
        </div>

        <div className="about__content">
          <SectionHeading eyebrow="About" title={site.name} id="about-title" />
          <p className="about__intro">{site.intro}</p>
          {/* TODO(owner): add a genuine personal introduction. */}
          <p className="about__todo">
            TODO: a true personal introduction in your own words.
          </p>
        </div>
      </div>
    </section>
  );
}
