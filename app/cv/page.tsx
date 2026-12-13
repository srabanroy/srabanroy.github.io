import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PrintButton } from "@/components/PrintButton";
import { cv } from "@/content/cv";
import { pageMeta } from "@/content/seo";
import styles from "./cv.module.css";

export const metadata: Metadata = pageMeta({
  title: "CV",
  description:
    "CV of Sraban Roy, AI business consultant and analyst: five years of business analysis, requirements and delivery for clients in North America, Europe and Asia.",
  path: "/cv/",
})

export default function CvPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className={styles.page}>
        <div className={`no-print ${styles.toolbar}`}>
          <Link href="/" className={styles.back}>
            ← Home
          </Link>
          <PrintButton className={styles.print} />
        </div>

        <article className={styles.sheet}>
          <div className={styles.top}>
            <h1 className={styles.name}>{cv.name}</h1>
            <p className={styles.title}>{cv.title}</p>
            <ul className={styles.contact}>
              {cv.contact.map((c) => (
                <li key={c.label}>
                  <span className={styles.k}>{c.label}</span> {c.href ? <a href={c.href}>{c.value}</a> : c.value}
                </li>
              ))}
            </ul>
          </div>

          <section className={styles.section}>
            <h2>Summary</h2>
            <p>{cv.summary}</p>
          </section>

          <section className={styles.section}>
            <h2>Core skills</h2>
            <dl className={styles.skills}>
              {cv.skills.map((s) => (
                <div key={s.group}>
                  <dt>{s.group}</dt>
                  <dd>{s.items}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className={styles.section}>
            <h2>Professional experience</h2>
            {cv.experience.map((c) => (
              <div key={c.org} className={styles.company}>
                <div className={styles.jobHead}>
                  <h3 className={styles.companyName}>
                    {c.org} <span className={styles.place}>| {c.place}</span>
                  </h3>
                  <span className={styles.period}>{c.period}</span>
                </div>
                {c.note && <p className={styles.org}>{c.note}</p>}
                {c.roles.map((r) => (
                  <div key={r.role} className={styles.job}>
                    <div className={styles.jobHead}>
                      <h4 className={styles.role}>{r.role}</h4>
                      {r.period && <span className={styles.period}>{r.period}</span>}
                    </div>
                    <ul>
                      {r.bullets.map((b) => (
                        <li key={b.slice(0, 30)}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ))}
          </section>

          <section className={styles.section}>
            <h2>Other client projects</h2>
            <ul className={styles.projects}>
              {cv.otherProjects.map((p) => (
                <li key={p.name}>
                  <strong>{p.name}</strong> – {p.detail}
                </li>
              ))}
            </ul>
          </section>

          <section className={styles.section}>
            <h2>Academic project</h2>
            <ul className={styles.projects}>
              {cv.academic.map((p) => (
                <li key={p.name}>
                  <strong>{p.name}</strong> – {p.detail}
                </li>
              ))}
            </ul>
          </section>

          <section className={styles.section}>
            <h2>Education</h2>
            {cv.education.map((e) => (
              <div key={e.degree} className={styles.job}>
                <div className={styles.jobHead}>
                  <h3>{e.degree}</h3>
                  <span className={styles.period}>{e.period}</span>
                </div>
                <p className={styles.org}>{e.org}</p>
                {e.note && <p className={styles.note}>{e.note}</p>}
              </div>
            ))}
          </section>

          <section className={styles.section}>
            <h2>Additional information</h2>
            <dl className={styles.skills}>
              {cv.additional.map((a) => (
                <div key={a.label}>
                  <dt>{a.label}</dt>
                  <dd>{a.value}</dd>
                </div>
              ))}
            </dl>
          </section>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
