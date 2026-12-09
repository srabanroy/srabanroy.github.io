import Link from "next/link";
import { profile } from "@/content/site";
import { ThemeToggle } from "./ThemeToggle";
import { IndexMenu } from "./chapters/IndexMenu";
import styles from "./SiteHeader.module.css";

const nav = [
  { href: "/#work", label: "Work" },
  { href: "/samples", label: "How I work" },
  { href: "/#projects", label: "AI projects" },
  { href: "/research", label: "Research" },
  { href: "/#journal", label: "Journal" },
];

export function SiteHeader() {
  return (
    <header className={`no-print ${styles.header}`}>
      <nav aria-label="Main" className={`container ${styles.nav}`}>
        <Link href="/" className={styles.brand}>
          {profile.name}
        </Link>
        <ul className={styles.links}>
          {nav.map((item) => (
            <li key={item.href}>
              <Link href={item.href}>{item.label}</Link>
            </li>
          ))}
        </ul>
        <div className={styles.actions}>
          <IndexMenu />
          <ThemeToggle />
          <Link href="/cv" className={styles.contact}>
            View CV
          </Link>
        </div>
      </nav>
    </header>
  );
}
