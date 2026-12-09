import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ProcessMap } from "@/components/ProcessMap";
import { samples } from "@/content/samples";
import { pageMeta } from "@/content/seo";
import { ChapterRail } from "@/components/chapters/ChapterRail";
import { profile } from "@/content/site";
import styles from "@/components/Article.module.css";
import s from "./samples.module.css";

export const metadata: Metadata = pageMeta({
  title: "How I work: an engagement walkthrough",
  description:
    "A full business analysis engagement on a fictional clinic: process data, redesign, requirements, user stories, UAT, traceability and the pitch.",
  path: "/samples/",
})

const toc = [
  { id: "problem", label: "Problem" },
  { id: "data", label: "Data" },
  { id: "process", label: "Process" },
  { id: "requirements", label: "Requirements" },
  { id: "stories", label: "User stories" },
  { id: "uat", label: "UAT" },
  { id: "trace", label: "Traceability" },
  { id: "pitch", label: "Pitch and demo" },
];

function Table({ columns, rows }: { columns: string[]; rows: string[][] }) {
  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c} scope="col">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]}>
              {r.map((cell, i) => (
                <td key={i} className={i === 0 ? s.id : undefined}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Step({ id, n, title, lead }: { id: string; n: string; title: string; lead?: string }) {
  return (
    <div id={id} className={s.stepHead} data-reveal>
      <span className={s.stepNum}>{n}</span>
      <h2>{title}</h2>
      {lead && <p className={s.lead}>{lead}</p>}
    </div>
  );
}

export default function SamplesPage() {
  const sc = samples.scenario;
  const d = samples.data;
  const max = Math.max(...d.steps.map((x) => x.days));

  return (
    <>
      <SiteHeader />
      <ChapterRail items={toc.map((t, i) => ({ id: t.id, num: String(i + 1).padStart(2, "0"), name: t.label }))} unit="Step" />
      <main id="main">
        <article>
          <header className={styles.wrap}>
            <Link href="/#work" className={styles.back}>
              ← Work
            </Link>
            <p className={styles.kicker}>{samples.kicker}</p>
            <h1 className={styles.title}>{samples.title}</h1>
            <p className={styles.summary}>{samples.intro}</p>
            <p className={`mono ${s.fictional}`}>Fictional scenario · {sc.org}</p>
            <nav aria-label="On this page" className={s.toc}>
              {toc.map((t, i) => (
                <a key={t.id} href={`#${t.id}`}>
                  <span className={s.tocNum}>{String(i + 1).padStart(2, "0")}</span>
                  {t.label}
                </a>
              ))}
            </nav>
          </header>

          <div className={styles.body}>
            <Step id="problem" n="01" title="Understand the problem" />
            <p>{sc.summary}</p>
            <blockquote>{sc.problem}</blockquote>
            <div className={s.scope}>
              <div>
                <h3 className={s.miniHead}>In scope</h3>
                <ul>
                  {sc.inScope.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className={s.miniHead}>Out of scope</h3>
                <ul>
                  {sc.outOfScope.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
            </div>
            <p className={s.small}>{sc.principles}</p>

            <Step id="data" n="02" title="Let the data describe the process" lead="Before redesigning anything, I measure how the current process actually behaves." />
            <p className={s.small}>Source: {d.source}</p>
            <div className={s.kpis} data-reveal-group>
              {d.kpis.map((k) => (
                <div key={k.label} className={s.kpi}>
                  <span className={s.kpiValue}>{k.value}</span>
                  <span className={s.kpiLabel}>{k.label}</span>
                </div>
              ))}
            </div>
            <h3 className={s.miniHead}>Median days spent in each step</h3>
            <div className={s.bars} role="list" data-reveal-group>
              {d.steps.map((x) => (
                <div key={x.step} className={s.barRow} role="listitem">
                  <span className={s.barLabel}>{x.step}</span>
                  <span className={s.barTrack}>
                    <span className={`${s.bar} ${x.days === max ? s.barHot : ""}`} style={{ width: `${(x.days / max) * 100}%` }} />
                  </span>
                  <span className={s.barValue}>{x.days} days</span>
                </div>
              ))}
            </div>
            <h3 className={s.miniHead} style={{ marginTop: 28 }}>
              From finding to fix
            </h3>
            <div className={s.insights} data-reveal-group>
              {d.insights.map((x) => (
                <div key={x.trace} className={s.insight}>
                  <p className={s.finding}>{x.finding}</p>
                  <p className={s.action}>
                    <span aria-hidden="true">→ </span>
                    {x.action} <span className={s.id}>{x.trace}</span>
                  </p>
                </div>
              ))}
            </div>

            <Step id="process" n="03" title="Design the future process" lead="Swimlanes show who does each step. Rounded amber boxes are end points." />
          </div>

          <div className={s.mapWide}>
            <ProcessMap lanes={samples.lanes} title="Swimlane process map for handling a patient's access or correction request" />
          </div>

          <div className={styles.body}>
            <details className={s.details}>
              <summary>The same process as text</summary>
              <ol>
                {samples.steps.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ol>
            </details>

            <Step id="requirements" n="04" title="Specify it" lead="Every requirement has an ID, a priority and a source, so nothing is untraceable." />
            <Table columns={["ID", "Type", "Requirement", "Priority", "Source"]} rows={samples.requirements.map((r) => [r.id, r.type, r.text, r.priority, r.source])} />

            <Step id="stories" n="05" title="Write it for the team" lead="User stories with acceptance criteria developers and testers can use directly." />
            {samples.stories.map((st) => (
              <div key={st.id} className={s.story}>
                <p className={s.storyHead}>
                  <span className={s.id}>{st.id}</span> <span className="mono">traces to {st.traces}</span>
                </p>
                <p className={s.storyText}>{st.story}</p>
                <ul className={s.criteria}>
                  {st.criteria.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>
            ))}

            <Step id="uat" n="06" title="Prove it works" lead="UAT cases the clinic's own staff can run before sign-off." />
            <Table columns={["ID", "Requirement", "Scenario", "Expected result"]} rows={samples.tests.map((t) => [t.id, t.req, t.scenario, t.expected])} />

            <Step id="trace" n="07" title="Keep it traceable" lead="Back to where each requirement came from, forward to how it's tested. Gaps show up at a glance: FR-05 has a test but no story yet." />
            <Table columns={["Requirement", "Source", "User story", "UAT"]} rows={samples.trace.map((t) => [t.req, t.source, t.story, t.tests])} />

            <Step id="pitch" n="08" title="Pitch it and demo it" lead="Decision-makers don't read requirement tables. A five-slide story and a guided demo get the decision." />
          </div>

          <div className={s.mapWide}>
            <ol className={s.slides} data-reveal-group>
              {samples.pitch.map((p) => (
                <li key={p.n} className={s.slide}>
                  <span className={s.slideNum}>{p.n}</span>
                  <span className={s.slideTitle}>{p.title}</span>
                  <span className={s.slideText}>{p.text}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className={styles.body}>
            <h2>Open questions for stakeholders</h2>
            <ul>
              {samples.openQuestions.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ul>

            <div className={styles.contactBox}>
              <p>This is how I take a messy process from first workshop to a decision. If your team is working on something similar, I&apos;d be glad to talk.</p>
              <Link href="/cv" className={styles.button}>
                View my CV
              </Link>
              <a href={`mailto:${profile.links.email}`} style={{ color: "var(--primary)", fontWeight: 600 }}>
                Email me →
              </a>
            </div>
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
