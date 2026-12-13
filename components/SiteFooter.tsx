import Link from "next/link";
import { profile } from "@/content/site";
import { Venom } from "./blueprint/Venom";
import styles from "./SiteFooter.module.css";
import chapterStyles from "./chapters/Chapters.module.css";

const siteLinks = [
  { href: "/#work", label: "Work" },
  { href: "/samples/", label: "How I work" },
  { href: "/#projects", label: "AI projects" },
  { href: "/research/", label: "Research" },
  { href: "/#journal", label: "Journal" },
  { href: "/cv/", label: "CV" },
];

export function SiteFooter() {
  return (
    <footer id="contact" className={`no-print container ${styles.footer}`}>
      <Venom href={`mailto:${profile.links.email}`}>
        <p className={`grad ${styles.line}`}>Have a process nobody trusts? Let&apos;s take it apart.</p>
      </Venom>
      <p className={styles.email}>{profile.links.email}</p>
      <div className={styles.row}>
        <nav aria-label="Site" className={styles.nav}>
          <ul className={styles.siteLinks}>
            {siteLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <ul className={styles.links} aria-label="Elsewhere">
          <li>
            <a href={profile.links.github}>GitHub</a>
          </li>
          <li>
            <a href={profile.links.linkedin}>LinkedIn</a>
          </li>
          {profile.links.strava && (
            <li>
              <a href={profile.links.strava}>Strava</a>
            </li>
          )}
          <li>
            <a href={`mailto:${profile.links.email}`}>Email</a>
          </li>
        </ul>
      </div>
      <p className={chapterStyles.wordmark} aria-hidden="true">
        {profile.name}
      </p>
      <p className={`mono ${styles.copyright}`}>
        © {new Date().getFullYear()} {profile.name}
      </p>
    </footer>
  );
}
