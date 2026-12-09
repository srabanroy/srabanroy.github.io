import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { formatDate, getPost, posts } from "@/content/journal";
import { getCase } from "@/content/work";
import { absoluteUrl, authorRef, breadcrumbLd, pageMeta } from "@/content/seo";
import styles from "@/components/Article.module.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getPost((await params).slug);
  if (!p) return {};
  return pageMeta({ title: p.title, description: p.excerpt, path: `/journal/${p.slug}/`, type: "article", publishedTime: p.date });
}

export default async function PostPage({ params }: Props) {
  const p = getPost((await params).slug);
  if (!p) notFound();
  const related = p.related ? getCase(p.related) : undefined;
  const path = `/journal/${p.slug}/`;
  const shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(absoluteUrl(path))}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: p.title,
        description: p.excerpt,
        datePublished: p.date,
        url: absoluteUrl(path),
        mainEntityOfPage: absoluteUrl(path),
        author: authorRef,
      },
      breadcrumbLd([
        { name: "Home", path: "/" },
        { name: "Journal", path: "/#journal" },
        { name: p.title, path },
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
            <Link href="/#journal" className={styles.back}>
              ← Journal
            </Link>
            <p className={styles.kicker}>
              Writing · {formatDate(p.date)} · {p.readTime}
            </p>
            <h1 className={styles.title}>{p.title}</h1>
          </header>
          <div className={styles.body}>
            {p.body.map((b, i) => {
              if (b.type === "h") return <h2 key={i}>{b.text}</h2>;
              if (b.type === "quote") return <blockquote key={i}>{b.text}</blockquote>;
              if (b.type === "list")
                return (
                  <ul key={i}>
                    {b.items?.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                );
              return (
                <p key={i} style={i === 0 ? { marginTop: 24 } : undefined}>
                  {b.text}
                </p>
              );
            })}
            <ul className={styles.links}>
              <li>
                <a href={shareUrl} target="_blank" rel="noopener noreferrer">
                  Share on LinkedIn ↗
                </a>
              </li>
            </ul>
          </div>
        </article>
        {related && (
          <nav aria-label="Related" className={styles.next} data-reveal>
            <Link href={`/work/${related.slug}`}>
              <span className="mono">The project behind this post</span>
              <span className={styles.nextTitle}>{related.title}</span>
            </Link>
          </nav>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
