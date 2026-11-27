import { ContactForm } from "../components/ContactForm";
import { SectionHeading } from "../components/SectionHeading";
import { SocialIcon } from "../components/SocialIcon";
import { socialIconName } from "../utils/socialIconName";
import { site } from "../data/site";

/**
 * Singularity / interior — Contact.
 */
export function Contact() {
  return (
    <section
      id="contact"
      className="interior-section contact"
      aria-labelledby="contact-title"
      data-reveal
    >
      <div className="contact__grid">
        {/* Left column */}
        <div className="contact__intro">
          <SectionHeading title="Contact" id="contact-title" />

          <p className="contact__message">
            Have a project in mind, or just want to say hello? Send a message
            and I'll get back to you.
          </p>

          <ul className="contact-social" aria-label="Contact links">
            {site.socials.map((s) => (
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

        {/* Right column */}
        <div className="contact__panel">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
