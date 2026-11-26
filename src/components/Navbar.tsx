import { site } from "../data/site";

/**
 * Slim top identity/navigation area for Home.
 *
 * Restrained: brand + a small set of links. Avoids competing with the
 * fixed bottom dock (Milestone 3). Keyboard + screen-reader accessible.
 */
export function Navbar() {
  return (
    <header className="navbar">
      <a className="navbar__brand" href="#home" aria-label={`${site.name} — home`}>
        <span className="navbar__name">{site.name}</span>
      </a>

      <nav className="navbar__nav" aria-label="Primary">
        <ul className="navbar__list">
          <li>
            <a className="navbar__link" href="#home">
              Home
            </a>
          </li>
          <li>
            {/* TODO(owner): add public/resume.pdf */}
            <a className="navbar__link navbar__link--resume" href={site.resumePath}>
              Resume
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
