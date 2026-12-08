"use client";
import { useState } from "react";
import ResumeLink from "@components/ResumeLink";
import ResumeModal from "@components/ResumeModal";
import { DocIcon } from "@components/Icons";
import styles from "@components/portfolio.module.css";
// The resume button in the top bar, a smaller version of the one on the home
// page: "Resume" opens the resume in the popup, and the download icon beside it
// downloads the PDF. On a phone only the round page icon shows, which opens
// the popup (it has its own Download button).
export default function NavResume() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <span className={`${styles.splitBtn} ${styles.navSplit}`}>
        <button type="button" aria-label="View Resume" className={`btn ${styles.splitPart}`} onClick={() => setOpen(true)}>
          <DocIcon /> <span className={styles.navResumeText}>Resume</span>
        </button>
        <ResumeLink className={`btn ${styles.splitPart} ${styles.splitDownload}`}>{null}</ResumeLink>
      </span>
      {open && <ResumeModal onClose={() => setOpen(false)} />}
    </>
  );
}
