"use client";

import { createPortal } from "react-dom";
import styles from "@components/portfolio.module.css";

// A popup in the middle of the screen, over a dark blurred page. Click outside,
// press Esc or use the close button to shut it. Only render it while it is
// open, since it needs the page to exist.
// With "side", it is a full-height panel that slides in from the right edge instead.
// With "wide", it is a big popup, e.g. for the resume PDF. "actions" are
// extra buttons shown beside the close button, e.g. "Download".
export default function Modal({ title, onClose, narrow = false, side = false, wide = false, actions, children }: { title: string; onClose: () => void; narrow?: boolean; side?: boolean; wide?: boolean; actions?: React.ReactNode; children: React.ReactNode }) {
  return createPortal(
    <div className={`${styles.modalBackdrop} ${side ? styles.modalBackdropSide : ""}`} onClick={onClose}>
      {/* Focus moves into the popup when it opens, so Esc works straight away. */}
      <div
        className={`${styles.modal} ${narrow ? styles.modalNarrow : ""} ${side ? styles.modalSide : ""} ${wide ? styles.modalWide : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        ref={(element) => element?.focus()}
        onClick={(event) => event.stopPropagation()}
        onKeyDown={(event) => event.key === "Escape" && onClose()}
      >
        <div className="flex items-center justify-between">
          <h2 className={styles.cardTitle}>{title}</h2>
          <div className="flex items-center gap-12">
            {actions}
            <button type="button" className={styles.modalClose} aria-label="Close" onClick={onClose}>✕</button>
          </div>
        </div>
        {children}
      </div>
    </div>,
    document.body,
  );
}
