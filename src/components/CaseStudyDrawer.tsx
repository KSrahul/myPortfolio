"use client";

import { createPortal } from "react-dom";
import { CheckIcon, CrossIcon, WarningIcon } from "@components/Icons";
import type { Project } from "@constant";
import styles from "@components/portfolio.module.css";

// A panel that slides in from the right with one project's story: where it
// started, my part in it, the choices I made and the result. Click outside,
// press Esc or use the close button to shut it. Only render it while it is open.
export default function CaseStudyDrawer({ project, onClose }: { project: Project; onClose: () => void }) {
  const story = project.caseStudy;
  if (!story) return null;

  return createPortal(
    <div className={styles.drawerBackdrop} onClick={onClose}>
      {/* Focus moves into the panel when it opens, so Esc works straight away. */}
      <aside
        className={styles.drawer}
        role="dialog"
        aria-modal="true"
        aria-label={`${project.name} case study`}
        tabIndex={-1}
        ref={(element) => element?.focus()}
        onClick={(event) => event.stopPropagation()}
        onKeyDown={(event) => event.key === "Escape" && onClose()}
      >
        {/* The top stays in place while the middle scrolls. */}
        <div className={styles.drawerHeader}>
          <div className="flex items-center justify-between">
            <span className={styles.drawerLabel}>Case Study</span>
            <button type="button" className={styles.modalClose} aria-label="Close" onClick={onClose}>✕</button>
          </div>
          <h2 className={styles.drawerTitle}>{project.name}</h2>
        </div>

        <div className={styles.drawerBody}>

          <section className={`${styles.drawerSection} ${styles.toneGray}`}>
            <h3 className={styles.drawerHeading}>Where it started</h3>
            <p className={`${styles.drawerText} text-muted`}>{story.challenge}</p>
          </section>

          <div className={styles.drawerPair}>
            {story.problems && (
              <section className={`${styles.drawerSection} ${styles.toneRed} ${styles.drawerCard}`}>
                <h3 className={styles.drawerHeading}>The problems</h3>
                <ul className={styles.checkList}>
                  {story.problems.map((problem, i) => <li key={i} className="flex items-center gap-8"><CrossIcon /> {problem}</li>)}
                </ul>
              </section>
            )}

            {story.challenges && (
              <section className={`${styles.drawerSection} ${styles.toneAmber} ${styles.drawerCard}`}>
                <h3 className={styles.drawerHeading}>The challenges</h3>
                <ul className={styles.checkList}>
                  {story.challenges.map((challenge, i) => <li key={i} className="flex items-center gap-8"><WarningIcon /> {challenge}</li>)}
                </ul>
              </section>
            )}
          </div>

          <section className={`${styles.drawerSection} ${styles.tonePurple} ${styles.drawerCard}`}>
            <h3 className={styles.drawerHeading}>My part</h3>
            <p className={`${styles.drawerText} text-muted`}>{story.role}</p>
          </section>

          <section className={`${styles.drawerSection} ${styles.toneCyan} ${styles.drawerCard}`}>
            <h3 className={styles.drawerHeading}>Key decisions</h3>
            <ul className={styles.checkList}>
              {story.decisions.map((decision, i) => <li key={i} className="flex items-center gap-8"><CheckIcon /> {decision}</li>)}
            </ul>
          </section>

        </div>

        {/* Outside the scrolling part, so it always stays at the bottom, full width. */}
        <div className={`${styles.drawerResult} ${styles.toneGreen}`}>
          <h3 className={styles.drawerHeading}>The result</h3>
          <p className={styles.drawerText}>{story.result}</p>
        </div>
      </aside>
    </div>,
    document.body,
  );
}
