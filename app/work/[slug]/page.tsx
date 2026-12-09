import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { caseStudies, getCase, type CaseFigure } from "@/content/work";
import styles from "@/components/Article.module.css";
import { absoluteUrl, authorRef, breadcrumbLd, metaDescription, pageMeta } from "@/content/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCase((await params).slug);
  if (!c) return {};
  return pageMeta({ title: c.title, description: c.summary, path: `/work/${c.slug}/`, type: "article" });
}

const backLink = {
  professional: { href: "/#work", label: "Professional work" },
  research: { href: "/#projects", label: "Applied AI and research" },
  coursework: { href: "/#builds", label: "Builds and coursework" },
};

function Figure({ f, priority }: { f: CaseFigure; priority?: boolean }) {
  return (
    <figure className={styles.figure} data-reveal>
      <div className={`${styles.media} ${f.framed ? styles.framed : ""}`}>
        <Image src={f.src} alt={f.alt} width={f.width} height={f.height} sizes="(max-width: 1000px) 100vw, 1000px" priority={priority} />
      </div>
      <figcaption className={`mono ${styles.caption}`}>{f.caption}</figcaption>
    </figure>
  );
}

export default async function CasePage({ params }: Props) {
  const c = getCase((await params).slug);
  if (!c) notFound();

  const siblings = caseStudies.filter((x) => x.category === c.category);
  const i = siblings.findIndex((x) => x.slug === c.slug);
  const next = siblings[(i + 1) % siblings.length];
  const back = backLink[c.category];
  const path = `/work/${c.slug}/`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: c.title,
        description: metaDescription(c.summary),
        url: absoluteUrl(path),
        mainEntityOfPage: absoluteUrl(path),
        author: authorRef,
        ...(c.figure ? { image: absoluteUrl(c.figure.src) } : {}),
      },
      breadcrumbLd([
        { name: "Home", path: "/" },
        { name: back.label, path: back.href },
        { name: c.title, path },
      ]),
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteHeader />
      <main id="main">
        <article>
          <header className={styles.wrap}>
            <Link href={back.href} className={styles.back}>
              ← {back.label}
            </Link>
            <p className={styles.kicker}>{c.kicker}</p>
            <h1 className={styles.title}>{c.title}</h1>
            <p className={styles.summary}>{c.summary}</p>
            <dl className={styles.meta}>
              {c.meta.map((m) => (
                <div key={m.label}>
                  <dt>{m.label}</dt>
                  <dd>{m.value}</dd>
                </div>
              ))}
            </dl>
            <p className={`mono ${styles.tags}`}>{c.tags.join(" · ")}</p>
            {c.outcomes && c.outcomes.length > 0 && (
              <div className={styles.contactBox}>
                <p className="mono" style={{ marginBottom: 8 }}>
                  Outcomes
                </p>
                <ul style={{ margin: 0, paddingLeft: "1.1rem" }}>
                  {c.outcomes.map((o) => (
                    <li key={o}>{o}</li>
                  ))}
                </ul>
              </div>
            )}
            {c.links && (
              <ul className={styles.links}>
                {c.links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} target="_blank" rel="noopener noreferrer">
                      {l.label} ↗
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </header>

          {c.figure && (
            <div className={styles.wide}>
              <Figure f={c.figure} priority />
            </div>
          )}

          <div className={styles.body}>
            {c.sections.map((s) => (
              <section key={s.heading} data-reveal>
                <h2>{s.heading}</h2>
                {s.paragraphs?.map((p) => (
                  <p key={p.slice(0, 32)}>{p}</p>
                ))}
                {s.bullets && (
                  <ul>
                    {s.bullets.map((b) => (
                      <li key={b.slice(0, 32)}>{b}</li>
                    ))}
                  </ul>
                )}
                {s.table && (
                  <div className={styles.tableWrap}>
                    <table className={styles.table}>
                      {s.table.caption && <caption>{s.table.caption}</caption>}
                      <thead>
                        <tr>
                          {s.table.columns.map((col) => (
                            <th key={col} scope="col">
                              {col}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {s.table.rows.map((row) => (
                          <tr key={row.join("|")}>
                            {row.map((cell, k) => (
                              <td key={k}>{cell}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}
            {c.note && <p className={`mono ${styles.note}`}>{c.note}</p>}
            {c.category === "professional" && (
              <div className={styles.contactBox}>
                <p>Client documents are confidential, but you can see how I work end to end on a fictional engagement: data analysis, process redesign, requirements, testing and the pitch.</p>
                <Link href="/samples" className={styles.button}>
                  See how I work
                </Link>
                <Link href="/cv" style={{ color: "var(--primary)", fontWeight: 600 }}>
                  View my CV →
                </Link>
              </div>
            )}
          </div>

          {c.extraFigures && (
            <div className={styles.wide}>
              {c.extraFigures.map((f) => (
                <Figure key={f.src} f={f} />
              ))}
            </div>
          )}
        </article>

        {next && next.slug !== c.slug && (
          <nav aria-label="More" className={styles.next} data-reveal-group>
            <Link href={`/work/${next.slug}`}>
              <span className="mono">Next</span>
              <span className={styles.nextTitle}>{next.title}</span>
            </Link>
            {c.category === "professional" ? (
              <Link href="/cv">
                <span className="mono">Experience</span>
                <span className={styles.nextTitle}>Read my full CV</span>
              </Link>
            ) : (
              <Link href="/research">
                <span className="mono">Research</span>
                <span className={styles.nextTitle}>Research interests: auditable generative AI</span>
              </Link>
            )}
          </nav>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
