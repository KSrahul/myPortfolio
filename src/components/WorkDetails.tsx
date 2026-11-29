"use client";

import { useState } from "react";
import Modal from "@components/Modal";
import { CheckIcon, ListIcon } from "@components/Icons";
import styles from "@components/portfolio.module.css";

// The company summary with a "Key contributions" button under it. The button
// opens a popup with the full list of what you did there. The popup holds only
// extra details, so nothing is read twice.
export default function WorkDetails({ company, summary, details }: { company: string; summary: string; details?: string[] }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <p className={`${styles.companySummary} text-muted`}>{summary}</p>
      {details && (
        <button type="button" className={`${styles.softBtn} ${styles.detailsButton}`} onClick={() => setOpen(true)}>
          <ListIcon /> Key contributions
        </button>
      )}
      {open && details && (
        <Modal title={`More about my work at ${company}`} onClose={() => setOpen(false)}>
          <ul className={styles.modalList}>
            {details.map((item, i) => <li key={i} className={styles.modalItem}><CheckIcon /> <span>{item}</span></li>)}
          </ul>
        </Modal>
      )}
    </>
  );
}
