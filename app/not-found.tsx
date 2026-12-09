import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import styles from "@/components/Article.module.css";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

const routes = [
  { href: "/", label: "Home", note: "Who I am and the work I do" },
  { href: "/#work", label: "Professional work", note: "Consulting and business analysis engagements" },
  { href: "/samples/", label: "How I work", note: "A full engagement, from process data to the pitch" },
  { href: "/research/", label: "Research interests", note: "Trustworthy AI in regulated settings" },
  { href: "/cv/", label: "CV", note: "Experience, education and tools" },
];

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <div className={styles.wrap}>
          <p className={styles.kicker}>404</p>
          <h1 className={styles.title}>This page took a wrong turn.</h1>
          <p className={styles.summary}>The link may be old, or the page may have moved. These are the places most people are looking for:</p>
          <ul className={styles.notFoundList}>
            {routes.map((r) => (
              <li key={r.href}>
                <Link href={r.href}>{r.label}</Link>
                <span> · {r.note}</span>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
