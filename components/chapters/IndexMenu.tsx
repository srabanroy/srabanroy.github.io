"use client";

import Link from "next/link";
import { useRef } from "react";
import { chapters } from "@/content/chapters";
import styles from "./Chapters.module.css";

const pages = [
  { href: "/samples/", label: "How I work", note: "A full engagement, step by step" },
  { href: "/research/", label: "Research interests", note: "Trustworthy AI in regulated settings" },
  { href: "/cv/", label: "CV", note: "Experience, education and tools" },
];

// "Index" in the header opens a full-screen list of the home page chapters and the other pages.
export function IndexMenu() {
  const ref = useRef<HTMLDialogElement>(null);
  const close = () => ref.current?.close();

  return (
    <>
      <button type="button" className={styles.indexButton} onClick={() => ref.current?.showModal()} aria-haspopup="dialog">
        <span>Index</span>
        <span className={styles.indexIcon} aria-hidden="true" />
      </button>
      <dialog
        ref={ref}
        className={styles.indexDialog}
        aria-label="Site index"
        data-lenis-prevent
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        <div className={`container ${styles.indexInner}`}>
          <div className={styles.indexTop}>
            <p className={styles.indexLabel}>Index</p>
            <button type="button" className={styles.indexClose} onClick={close}>
              Close
            </button>
          </div>
          <ol className={styles.indexChapters}>
            {chapters.map((c) => (
              <li key={c.id}>
                <Link href={`/#${c.id}`} onClick={close}>
                  <span className={styles.indexNum}>{c.num}</span>
                  <span className={styles.indexName}>{c.name}</span>
                  <span className={styles.indexNote}>{c.note}</span>
                </Link>
              </li>
            ))}
          </ol>
          <ul className={styles.indexPages}>
            {pages.map((p) => (
              <li key={p.href}>
                <Link href={p.href} onClick={close}>
                  {p.label}
                </Link>
                <span> · {p.note}</span>
              </li>
            ))}
          </ul>
        </div>
      </dialog>
    </>
  );
}
