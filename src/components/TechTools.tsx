"use client";
import { useState } from "react";
import Modal from "@components/Modal";
import { CheckIcon, ListIcon } from "@components/Icons";
import type { Company } from "@constant";
import styles from "@components/portfolio.module.css";
// A "Tech & Tools used" button. It opens a small popup with every tech and tool
// used at the company, one group per line.
export default function TechTools({ company, tech }: { company: string; tech: NonNullable<Company["tech"]> }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className={`${styles.softBtn} ${styles.softBtnSmall}`} onClick={() => setOpen(true)}>
        <ListIcon /> Tech & Tools used
      </button>
      {open && (
        // Same look as the "Key contributions" popup: one card per group, with
        // a tick, a small purple label and the tools under it.
        <Modal title={`Tech & Tools used at ${company}`} large compact onClose={() => setOpen(false)}>
          <ol className={styles.workList}>
            {tech.map((row) => (
              <li key={row.group} className={styles.workItem}>
                <span className={styles.workTick}><CheckIcon /></span>
                <div className={styles.workBody}>
                  <span className={styles.workLabel}>{row.group}</span>
                  <span>{row.items.join(", ")}</span>
                </div>
              </li>
            ))}
          </ol>
        </Modal>
      )}
    </>
  );
}
// The groups, one per line, with the group name in bold. Also used in the
// "Key contributions" popup.
export function TechList({ tech }: { tech: NonNullable<Company["tech"]> }) {
  return tech.map((row) => (
    <div key={row.group}><strong>{row.group}:</strong> {row.items.join(", ")}</div>
  ));
}
