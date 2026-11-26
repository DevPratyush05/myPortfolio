import { lazy, Suspense } from "react";

import { Navbar } from "../components/Navbar";
import { site } from "../data/site";

// Lazy-load the (large) Three.js scene; keep it isolated from UI.
const BlackHoleCanvas = lazy(() =>
  import("../blackhole/BlackHoleCanvas").then((m) => ({
    default: m.BlackHoleCanvas,
  })),
);

/**
 * Home / exterior.
 *
 * Visitor begins outside the black hole. Slim top identity/navigation,
 * welcome/identity content, restrained navigation, resume + social
 * links, and the supplied scene. Content sits above the canvas and
 * remains readable. No fabricated content.
 */
export function Home() {
  return (
    <section id="home" className="home" aria-label="Home">
      <Suspense fallback={null}>
        <BlackHoleCanvas />
      </Suspense>

      <Navbar />

      <div className="home__content">
        <p className="home__eyebrow">Welcome</p>
        {site.statusBadge ? (
          <p className="home__status">
            <span className="home__status-dot" aria-hidden="true" />
            {site.statusBadge}
          </p>
        ) : null}
        <h1 className="home__title">{site.name}</h1>
        <p className="home__role">{site.role}</p>
        <p className="home__intro">{site.intro}</p>

        <div className="home__actions">
          <a className="button button--primary" href={site.resumePath}>
            Resume
          </a>
          <a className="button button--ghost" href="#contact">
            Contact
          </a>
        </div>

        <SocialLinks />
      </div>
    </section>
  );
}

function SocialLinks() {
  return (
    <ul className="home__social" aria-label="Social links">
      {site.socials.map((s) => (
        <li key={s.href}>
          <a
            href={s.href}
            rel={s.href.startsWith("mailto:") ? undefined : "noreferrer noopener"}
            target={s.href.startsWith("mailto:") ? undefined : "_blank"}
          >
            {s.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
