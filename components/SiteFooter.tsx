import { profile } from "@/content/site";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer id="contact" className={`no-print container ${styles.footer}`}>
      <div className={styles.row}>
        <div>
          <p className={styles.line}>Have a problem worth solving? Let&apos;s talk.</p>
          <a href={`mailto:${profile.links.email}`} className={styles.button}>
            Get in touch
          </a>
        </div>
        <ul className={styles.links}>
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
      <p className={`mono ${styles.copyright}`}>
        © {new Date().getFullYear()} {profile.name}
      </p>
    </footer>
  );
}
