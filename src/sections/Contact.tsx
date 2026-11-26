import { SectionHeading } from "../components/SectionHeading";
import { site } from "../data/site";

/**
 * Singularity / interior — Contact.
 *
 * No invented contact details. Owner-supplied genuine links only.
 */
export function Contact() {
  return (
    <section id="contact" className="interior-section" aria-labelledby="contact-title" data-reveal>
      <SectionHeading
        eyebrow="Inside the singularity"
        title="Contact"
        id="contact-title"
        description="TODO: a true, short contact introduction."
      />

      <div className="contact-actions">
        {/* TODO(owner): add public/resume.pdf */}
        <a className="button button--primary" href={site.resumePath}>
          Resume
        </a>
        {site.socials.length > 0 ? (
          <ul className="home__social" aria-label="Contact links">
            {site.socials.map((s) => (
              <li key={s.href}>
                <a href={s.href} rel="noreferrer noopener" target="_blank">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        ) : (
          /* TODO(owner): add genuine contact/social links; no invented details */
          <p className="interior-note">TODO: genuine contact details.</p>
        )}
      </div>
    </section>
  );
}
