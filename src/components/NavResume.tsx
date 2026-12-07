"use client";
import { useState } from "react";
import ResumeModal from "@components/ResumeModal";
import { DocIcon } from "@components/Icons";
import styles from "@components/portfolio.module.css";
// The "Resume" button in the top bar. It opens the resume in the popup, where
// it can be read and downloaded. On a phone it's just the page icon.
export default function NavResume() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" aria-label="View Resume" className={`btn ${styles.navResume}`} onClick={() => setOpen(true)}>
        <DocIcon /> <span className={styles.navResumeText}>Resume</span>
      </button>
      {open && <ResumeModal onClose={() => setOpen(false)} />}
    </>
  );
}
