import { DecodeText } from "./DecodeText";
import styles from "./Chapters.module.css";

// The stage label that opens each home page chapter: "01 / 05 · Discover", then what it covers.
export function ChapterMark({ id, num, total, name, note, className }: { id: string; num: string; total: number; name: string; note: string; className?: string }) {
  return (
    <p id={id} className={`${styles.mark} ${className ?? ""}`}>
      <span className={styles.markNum}>
        {num}
        <span className={styles.markTotal}> / {String(total).padStart(2, "0")}</span>
      </span>
      <span className={styles.markRule} aria-hidden="true" />
      <DecodeText text={name.toUpperCase()} className={styles.markName} />
      <span className={styles.markNote}>{note}</span>
    </p>
  );
}
