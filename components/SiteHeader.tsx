import Link from "next/link";
import { profile } from "@/content/site";
import { IndexMenu } from "./chapters/IndexMenu";
import styles from "./SiteHeader.module.css";

const nav = [
  { href: "/#work", label: "Work" },
  { href: "/samples/", label: "How I work" },
  { href: "/#projects", label: "AI projects" },
  { href: "/research/", label: "Research" },
];

// A compact bar that floats off the top edge, centred and sized to its content, over a blur.
export function SiteHeader() {
  return (
    <header className={`no-print ${styles.header}`}>
      <nav aria-label="Main" className={styles.pill}>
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
        <IndexMenu />
        <Link href="/cv/" className={styles.contact}>
          View CV
        </Link>
      </nav>
    </header>
  );
}
