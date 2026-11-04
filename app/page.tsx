import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { HeroArt } from "@/components/HeroArt";
import { Stages } from "@/components/Stages";
import {
  about,
  builds,
  education,
  experience,
  capabilities,
  hero,
  homeWork,
  journalPlaceholders,
  otherRepos,
  photos,
  profile,
  show,
  testimonials,
  tools,
} from "@/content/site";
import { getCase, type CaseStudy } from "@/content/work";
import { research } from "@/content/research";
import { formatDate, posts } from "@/content/journal";
import styles from "./page.module.css";

function SectionHead({ id, title, intro, linkLabel, href }: { id: string; title: string; intro?: string; linkLabel?: string; href?: string }) {
  return (
    <div className={styles.sectionHead}>
      <div>
        <h2 id={id}>{title}</h2>
        {intro && <p className={styles.sectionIntro}>{intro}</p>}
      </div>
      {linkLabel && href && (
        <Link href={href} className={styles.textLink}>
          {linkLabel} →
        </Link>
      )}
    </div>
  );
}

const cases = (slugs: string[]) => slugs.map(getCase).filter((c): c is CaseStudy => Boolean(c));

export default function Home() {
  const hasPhoto = Boolean(hero.photoLight || hero.photoDark);
  const featured = getCase(homeWork.featured)!;
  const aiList = cases(homeWork.aiList);
  const professional = cases(homeWork.professional);
  const latest = posts[0];
  const showPhotos = photos.length > 0 || show.photosWhenEmpty;
  const showCaption = hasPhoto || show.heroCaptionPlaceholder;

  return (
    <>
      <SiteHeader />
      <main id="main">
        {/* Hero */}
        <section className={`container ${styles.hero}`}>
          <p className={styles.eyebrow}>{profile.eyebrow}</p>
          <h1 className={styles.headline}>{profile.headline}</h1>
          <div className={styles.heroRow}>
            <p className={styles.intro}>{profile.intro}</p>
            <div className={styles.heroActions}>
              <div className={styles.ctas}>
                <Link href="/cv" className={styles.button}>
                  View my CV
                </Link>
                <Link href="/samples" className={styles.buttonSecondary}>
                  See how I work
                </Link>
              </div>
              <Link href="/research" className={styles.researchLink}>
                Research interests →
              </Link>
            </div>
          </div>
        </section>

        <figure className={styles.heroFigure}>
          <div className={styles.heroMedia}>
            {hasPhoto ? (
              <>
                <Image src={hero.photoLight || hero.photoDark} alt={hero.alt} fill priority sizes="(max-width: 1264px) 100vw, 1200px" className={styles.photoLight} />
                <Image src={hero.photoDark || hero.photoLight} alt={hero.alt} fill sizes="(max-width: 1264px) 100vw, 1200px" className={styles.photoDark} />
              </>
            ) : (
              <HeroArt title="A tangled line that becomes a clear route over the hills, passing Discover, Analyse, Design and Specify, up to a summit marked Decide" />
            )}
          </div>
          {showCaption && (
            <figcaption className={`mono ${styles.heroCaption}`}>
              <span>
                <span className={styles.amber}>{hero.caption.label}</span> · {hero.caption.place} · {hero.caption.date}
              </span>
              <span>From the latest walk post →</span>
            </figcaption>
          )}
        </figure>

        {/* What I do */}
        <section className={`container ${styles.hireSection}`} aria-labelledby="what-i-do">
          <div className={styles.capHead}>
            <h2 id="what-i-do" className={styles.hireHeading}>
              {capabilities.heading}
            </h2>
            <p className={styles.sectionIntro}>{capabilities.intro}</p>
          </div>
          <div className={styles.pillars}>
            {capabilities.pillars.map((p, i) => (
              <div key={p.title} className={styles.pillar}>
                <span className={styles.pillarNum}>{String(i + 1).padStart(2, "0")}</span>
                <h3 className={styles.pillarTitle}>{p.title}</h3>
                <p className={styles.pillarText}>{p.text}</p>
                <ul className={styles.pillarTags}>
                  {p.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <dl className={styles.proof}>
            {capabilities.proof.map((p) => (
              <div key={p.label}>
                <dt>{p.value}</dt>
                <dd>{p.label}</dd>
              </div>
            ))}
          </dl>
          <div className={styles.hireCtas}>
            <Link href="/cv" className={styles.button}>
              View my CV
            </Link>
            <a href={`mailto:${profile.links.email}`} className={styles.buttonSecondary}>
              Email me
            </a>
            {profile.links.booking && (
              <a href={profile.links.booking} className={styles.buttonSecondary}>
                Book a 15-minute chat
              </a>
            )}
            <a href={profile.links.linkedin} className={styles.textLink}>
              LinkedIn →
            </a>
          </div>
        </section>

        {/* About */}
        <section className={`container ${styles.about}`} aria-labelledby="about">
          <p className={styles.label} id="about">
            About
          </p>
          <div className={styles.aboutBody}>
            <p className={styles.aboutLead}>{about.lead}</p>
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 24)} className={styles.muted}>
                {p}
              </p>
            ))}
            <div className={styles.timelines}>
              <div>
                <h3 className={styles.miniHead}>Experience</h3>
                <ul className={styles.timeline}>
                  {experience.map((e) => (
                    <li key={e.role + e.org}>
                      <span>
                        {e.role} <span className={styles.muted}>· {e.org}</span>
                      </span>
                      <span className="mono">{e.period}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className={styles.miniHead}>Education</h3>
                <ul className={styles.timeline}>
                  {education.map((e) => (
                    <li key={e.degree}>
                      <span>
                        {e.degree} <span className={styles.muted}>· {e.org}</span>
                      </span>
                      <span className="mono">{e.period}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="container" aria-label="Tools">
          <ul className={styles.tools}>
            {tools.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </section>

        {/* Professional work */}
        <section className={`container ${styles.section}`} aria-labelledby="work">
          <SectionHead id="work" title="Professional work" intro="Short case notes from five years of business analysis and delivery." linkLabel="Full CV" href="/cv" />
          <div className={styles.caseGrid}>
            {professional.map((c) => (
              <Link key={c.slug} href={`/work/${c.slug}`} className={styles.caseCard}>
                <span className="mono">{c.kicker.replace("Case note · ", "")}</span>
                <span className={styles.caseTitle}>{c.title}</span>
                <span className={styles.caseSummary}>{c.summary}</span>
                <span className={styles.caseMore}>Read case note →</span>
              </Link>
            ))}
            <Link href="/samples" className={`${styles.caseCard} ${styles.samplesCard}`}>
              <span className="mono">How I work</span>
              <span className={styles.caseTitle}>From messy process to boardroom decision</span>
              <span className={styles.caseSummary}>A full engagement on a fictional clinic: data analysis, process redesign, requirements, testing, and the pitch.</span>
              <span className={styles.caseMore}>See the walkthrough →</span>
            </Link>
          </div>
        </section>

        {testimonials.length > 0 && (
          <section className={`container ${styles.section}`} aria-labelledby="said">
            <SectionHead id="said" title="What people say" />
            <div className={styles.quotes}>
              {testimonials.map((t) => (
                <figure key={t.name} className={styles.quote}>
                  <blockquote>“{t.quote}”</blockquote>
                  <figcaption>
                    <strong>{t.name}</strong> <span className={styles.muted}>· {t.role}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* Applied AI and research */}
        <section className={`container ${styles.section}`} aria-labelledby="projects">
          <SectionHead id="projects" title="Applied AI and research" intro="Projects where evaluation and trust mattered as much as the model." />
          <div className={styles.workGrid}>
            <article className={styles.featured}>
              {featured.figure && (
                <div className={styles.featuredFrame}>
                  <Image src={featured.figure.src} alt={featured.figure.alt} width={featured.figure.width} height={featured.figure.height} sizes="(max-width: 900px) 100vw, 680px" />
                </div>
              )}
              <div className={styles.featuredBody}>
                <p className={styles.kicker}>Featured · {featured.kicker}</p>
                <h3 className={styles.featuredTitle}>
                  <Link href={`/work/${featured.slug}`}>{featured.title}</Link>
                </h3>
                <p className={styles.muted}>{featured.summary}</p>
                <p className="mono">{featured.tags.join(" · ")}</p>
              </div>
            </article>
            <ul className={styles.workList}>
              {aiList.map((item) => (
                <li key={item.slug}>
                  <Link href={`/work/${item.slug}`} className={styles.workItem}>
                    <span className={styles.workTitle}>
                      {item.title}
                      <span className={styles.arrow} aria-hidden="true">
                        →
                      </span>
                    </span>
                    <span className={styles.workSummary}>{item.summary}</span>
                    <span className="mono">{item.kicker.toLowerCase()}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Builds */}
        <section className={`container ${styles.section}`} aria-labelledby="builds">
          <SectionHead id="builds" title="Builds and coursework" intro="Design, DevOps and data work from my Deakin units and my own R&D." linkLabel="All repositories" href={profile.links.github} />
          <div className={styles.cardGrid}>
            {builds.map((b) => (
              <article key={b.title} className={styles.card}>
                <div className={styles.cardMedia}>
                  {b.image ? (
                    <Image src={b.image.src} alt={b.image.alt} width={b.image.width} height={b.image.height} sizes="(max-width: 900px) 100vw, 400px" />
                  ) : (
                    b.stages && <Stages stages={b.stages} label={b.stagesLabel} numbered={b.numbered ?? true} />
                  )}
                </div>
                <div className={styles.cardBody}>
                  <p className={styles.badges}>
                    <span className={styles.tag}>{b.tag}</span>
                    <span className={styles.badge}>{b.tech}</span>
                  </p>
                  <h3 className={styles.cardTitle}>{b.href ? <Link href={b.href}>{b.title}</Link> : b.title}</h3>
                  <p className={styles.cardSummary}>{b.summary}</p>
                </div>
              </article>
            ))}
          </div>
          <ul className={styles.repos}>
            {otherRepos.map((r) => (
              <li key={r.name}>
                <a href={r.href}>{r.name}</a> <span className="mono">{r.note}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Research */}
        <section className={`container ${styles.section}`} aria-labelledby="research">
          <div className={styles.research}>
            <div>
              <p className={styles.label}>Research interests</p>
            </div>
            <div>
              <h2 id="research" className={styles.researchTheme}>
                {research.theme}
              </h2>
              <ol className={styles.questions}>
                {research.questions.slice(0, 3).map((q) => (
                  <li key={q}>{q}</li>
                ))}
              </ol>
              <Link href="/research" className={styles.buttonSecondary}>
                Read my research interests
              </Link>
            </div>
          </div>
        </section>

        {/* Journal */}
        <section className={`container ${styles.section} ${styles.journal}`} aria-labelledby="journal">
          <div>
            <h2 id="journal" className={styles.sectionTitle}>
              Journal
            </h2>
            <p className={`${styles.muted} ${styles.journalIntro}`}>Thoughts on business analysis, AI and the occasional long walk.</p>
          </div>
          <div className={styles.posts}>
            {latest && (
              <article className={styles.post}>
                <p className="mono">
                  writing · {formatDate(latest.date)} · {latest.readTime}
                </p>
                <h3 className={styles.postTitle}>
                  <Link href={`/journal/${latest.slug}`}>{latest.title}</Link>
                </h3>
                <p className={styles.muted}>{latest.excerpt}</p>
              </article>
            )}
            {show.walkAndNotePlaceholders &&
              journalPlaceholders.map((post, i) => (
                <article key={i} className={styles.post}>
                  {post.kind === "walk" ? (
                    <>
                      <p className="mono">
                        <span className={styles.amber}>walk</span> · {post.date} · {post.stats}
                      </p>
                      <p className={styles.postBody}>{post.body}</p>
                      <div className={styles.thumbs}>
                        {Array.from({ length: post.photos }, (_, n) => (
                          <div key={n} className={styles.thumb} aria-hidden="true" />
                        ))}
                      </div>
                    </>
                  ) : (
                    <>
                      <p className="mono">note · {post.date}</p>
                      <p className={styles.note}>{post.body}</p>
                    </>
                  )}
                </article>
              ))}
          </div>
        </section>

        {showPhotos && (
          <section className={`container ${styles.section}`} aria-labelledby="photos">
            <SectionHead id="photos" title="Photos" />
            <div className={styles.photoGrid}>
              {photos.length > 0
                ? photos.map((p) => (
                    <div key={p.src} className={styles.photoCell}>
                      <Image src={p.src} alt={p.alt} fill sizes="(max-width: 640px) 50vw, 200px" />
                    </div>
                  ))
                : Array.from({ length: 6 }, (_, n) => (
                    <div key={n} className={`${styles.photoCell} ${styles.photoEmpty}`} aria-hidden="true">
                      {n === 0 ? "[Your walk photos]" : ""}
                    </div>
                  ))}
            </div>
          </section>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
