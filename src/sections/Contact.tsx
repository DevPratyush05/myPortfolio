import { SectionHeading } from "../components/SectionHeading";
import { SocialIcon } from "../components/SocialIcon";
import { socialIconName } from "../utils/socialIconName";
import { site } from "../data/site";

/**
 * Singularity / interior — Contact.
 *
 * Genuine, owner-supplied contact details only. No invented details.
 * (A contact-form endpoint is stored in data but no form is built
 * here; this task doesn't add unrelated features.)
 */
export function Contact() {
  return (
    <section id="contact" className="interior-section" aria-labelledby="contact-title" data-reveal>
      <SectionHeading
        eyebrow="Inside the singularity"
        title="Contact"
        id="contact-title"
        description="Reach out — I'm available for freelance."
      />

      <div className="contact-actions">
        <a className="button button--primary" href={`mailto:${site.email}`}>
          Email me
        </a>
        <a className="button button--ghost" href={site.resumePath}>
          Resume
        </a>

        <ul className="home__social" aria-label="Contact links">
          {site.socials
            .filter((s) => !s.href.startsWith("mailto:"))
            .map((s) => (
              <li key={s.href}>
                <a
                  href={s.href}
                  aria-label={s.label}
                  title={s.label}
                  rel="noreferrer noopener"
                  target="_blank"
                >
                  <SocialIcon name={socialIconName(s.label, s.href)} />
                  <span className="sr-only">{s.label}</span>
                </a>
              </li>
            ))}
        </ul>
      </div>
    </section>
  );
}
