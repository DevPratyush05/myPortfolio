/**
 * Map a social link label/href to a SocialIcon name.
 */
import type { SocialIconName } from "../components/SocialIcon";

export function socialIconName(label: string, href: string): SocialIconName {
  const l = `${label} ${href}`.toLowerCase();
  if (l.includes("github")) return "github";
  if (l.includes("linkedin")) return "linkedin";
  if (l.includes("twitter") || l.includes("x.com") || /\bx\b/.test(l))
    return "twitter";
  if (l.includes("instagram")) return "instagram";
  if (l.includes("mailto:") || l.includes("email") || l.includes("mail"))
    return "mail";
  return "mail";
}
