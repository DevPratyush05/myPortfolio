import {
  Briefcase,
  Home as HomeIcon,
  Layers,
  Mail,
  User,
} from "lucide-react";

/**
 * Fixed bottom dock — primary navigation.
 *
 * Home, Skills, Work, Contact, About. One navigation system (no
 * competing duplicates). Direct section navigation works by mouse +
 * keyboard; graceful anchor jumps; scroll-margin keeps targets clear
 * of the dock. `aria-label`, accessible names, visible focus.
 */
const ITEMS = [
  { id: "home", label: "Home", href: "#home", Icon: HomeIcon },
  { id: "skills", label: "Skills", href: "#skills", Icon: Layers },
  { id: "work", label: "Work", href: "#work", Icon: Briefcase },
  { id: "contact", label: "Contact", href: "#contact", Icon: Mail },
  // TODO: About environment arrives in Milestone 5; anchor reserved.
  { id: "about", label: "About", href: "#about", Icon: User },
] as const;

export function BottomDock() {
  return (
    <nav className="dock" aria-label="Sections">
      <ul className="dock__list">
        {ITEMS.map(({ id, label, href, Icon }) => (
          <li key={id}>
            <a className="dock__link" href={href}>
              <Icon className="dock__icon" aria-hidden="true" size={20} />
              <span className="dock__label">{label}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
