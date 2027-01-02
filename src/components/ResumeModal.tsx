"use client";
import { useState } from "react";
import Modal from "@components/Modal";
import ResumeLink from "@components/ResumeLink";
import { profile } from "@constant";
import styles from "@components/portfolio.module.css";
// The resume PDF in a large popup, with a Download button at the top and a
// link to open it in a new tab, for phones that can't show it in the page.
// Opened from the top bar's "Resume" button and from "View Resume".
export default function ResumeModal({ onClose }: { onClose: () => void }) {
  // Turns true once the resume has loaded in the frame.
  const [loaded, setLoaded] = useState(false);
  return (
    <Modal title="Resume" wide onClose={onClose} actions={<ResumeLink className={`btn btn-fill ${styles.modalDownload}`}>Download</ResumeLink>}>
      {/* No page list on the side, and the resume opens at 75% zoom. The
          "Loading resume…" text sits behind it and is covered once it shows. */}
      <div className={styles.resumeBox}>
        <iframe src={`${profile.resumeUrl}#navpanes=0&zoom=75`} title={`${profile.name} resume`} className={styles.resumeFrame} onLoad={() => setLoaded(true)} />
        {/* If the resume is still not showing after a few seconds (it is slow or
            failed to load), a message and a Download button appear in the middle. */}
        {!loaded && (
          <div className={styles.resumeError}>
            <span className="text-muted">Error in viewing?</span>
            <ResumeLink className="btn btn-fill">Download</ResumeLink>
          </div>
        )}
      </div>
      <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className={`${styles.resumeOpen} text-muted`}>Open in a new tab ↗</a>
    </Modal>
  );
}
