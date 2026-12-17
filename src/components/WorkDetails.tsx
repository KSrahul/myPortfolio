"use client";
import { useState } from "react";
import Modal from "@components/Modal";
import { TechList } from "@components/TechTools";
import { CheckIcon, ListIcon } from "@components/Icons";
import type { Company } from "@constant";
import styles from "@components/portfolio.module.css";
// The company summary with a "Key contributions" button under it. The button
// opens a popup with the full list of what you did there: one card with a
// tick and a short label for each point, so it's easy to scan. The popup holds only extra details, so nothing is read twice.
// At the bottom of the popup, "Tech used" lists all the tools, one group per row.
export default function WorkDetails({ company, summary, details, tech }: { company: string; summary: string; details?: string[]; tech?: Company["tech"] }) {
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
        <Modal title={`More about my work at ${company}`} large onClose={() => setOpen(false)}>
          <ol className={styles.workList}>
            {details.map((item, i) => {
              const [label, text] = splitLabel(item);
              return (
                <li key={i} className={`${styles.workItem} ${label === "Impact" ? styles.workImpact : ""}`}>
                  <span className={styles.workTick}><CheckIcon /></span>
                  <div className={styles.workBody}>
                    {label && <span className={styles.workLabel}>{label}</span>}
                    <span>{emphasize(text)}</span>
                  </div>
                </li>
              );
            })}
            {/* The last card lists the tech, one group per line, in the same style as the cards above. */}
            {tech && (
              <li className={styles.workItem}>
                <span className={styles.workTick}><CheckIcon /></span>
                <div className={styles.workBody}>
                  <span className={styles.workLabel}>Tech & Tools used</span>
                  <TechList tech={tech} />
                </div>
              </li>
            )}
          </ol>
        </Modal>
      )}
    </>
  );
}
// The words between ** ** show in bold, and the key figures (like 64% or
// ~32 to 97+) show in the accent colour, so the results stand out.
function emphasize(text: string) {
  return text.split("**").flatMap((part, index) => {
    if (index % 2) return <strong key={index}>{part}</strong>;
    return part.split(figure).map((piece, i) => (i % 2 ? <span key={`${index}-${i}`} className={styles.workFigure}>{piece}</span> : piece));
  });
}
// A range like "~32 to 97+", or a percent like "64%" or "55%+".
const figure = /(~\d+ to \d+\+|\d+%\+?)/;
// A point can start with a short label, written as "Label | the rest of the point".
function splitLabel(item: string): [string, string] {
  const [label, ...rest] = item.split(" | ");
  return rest.length ? [label, rest.join(" | ")] : ["", item];
}
