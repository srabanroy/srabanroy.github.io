import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { research } from "@/content/research";
import { pageMeta } from "@/content/seo";
import { getCase } from "@/content/work";
import { profile } from "@/content/site";
import styles from "@/components/Article.module.css";

export const metadata: Metadata = pageMeta({
  title: "Research interests",
  description: research.theme,
  path: "/research/",
})

export default function ResearchPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <article>
          <header className={styles.wrap}>
            <Link href="/" className={styles.back}>
              ← Home
            </Link>
            <p className={styles.kicker}>{research.label}</p>
            <h1 className={styles.title}>{research.theme}</h1>
          </header>

          <div className={styles.body}>
            <p style={{ marginTop: 24 }}>{research.intro}</p>

            <h2>Expertise I bring to it</h2>
            <ul>
              {research.expertise.map((w) => (
                <li key={w.slice(0, 24)}>{w}</li>
              ))}
            </ul>

            <h2>Questions that interest me</h2>
            <ol>
              {research.questions.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ol>

            <h2>Methods and techniques</h2>
            <ul className={styles.chips}>
              {research.components.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>

            <h2>Related fields</h2>
            <ul className={styles.chips}>
              {research.fields.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>

            <h2>Related work</h2>
            <ul className={styles.evidence}>
              {research.evidence.map((e) => {
                const c = getCase(e.slug);
                if (!c) return null;
                return (
                  <li key={e.slug}>
                    <Link href={`/work/${c.slug}`}>{c.title}</Link>
                    <p className="mono" style={{ margin: "4px 0 0" }}>
                      {e.note}
                    </p>
                  </li>
                );
              })}
            </ul>

            <p style={{ marginTop: 32 }}>
              Happy to talk about any of this.{" "}
              <a href={`mailto:${profile.links.email}`} style={{ color: "var(--primary)", fontWeight: 600 }}>
                Email me
              </a>{" "}
              or{" "}
              <a href={profile.links.linkedin} style={{ color: "var(--primary)", fontWeight: 600 }}>
                connect on LinkedIn
              </a>
              .
            </p>
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
