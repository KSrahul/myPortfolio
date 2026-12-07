"use client";
import { useState } from "react";
import ResumeLink from "@components/ResumeLink";
import ResumeModal from "@components/ResumeModal";
import { DocIcon } from "@components/Icons";
import styles from "@components/portfolio.module.css";
// One resume button in two halves: "View Resume" opens the PDF in a large
// popup on the page, and the download icon beside it downloads the PDF.
export default function ViewResume() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <span className={styles.splitBtn}>
        <button type="button" className={`btn ${styles.splitPart}`} onClick={() => setOpen(true)}>
          <DocIcon /> View Resume
        </button>
        <ResumeLink className={`btn ${styles.splitPart} ${styles.splitDownload}`}>{null}</ResumeLink>
      </span>
      {open && <ResumeModal onClose={() => setOpen(false)} />}
    </>
  );
}
