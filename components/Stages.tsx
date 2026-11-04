import styles from "./Stages.module.css";

// Chips drawn from real names (pipeline stages, countries), used where a project has no screenshot.
export function Stages({ stages, label = "Pipeline stages", numbered = true }: { stages: string[]; label?: string; numbered?: boolean }) {
  return (
    <ol className={styles.stages} aria-label={label}>
      {stages.map((s, i) => (
        <li key={s} className={numbered ? undefined : styles.plain}>
          {numbered && <span className={styles.index}>{String(i + 1).padStart(2, "0")}</span>}
          {s}
        </li>
      ))}
    </ol>
  );
}
