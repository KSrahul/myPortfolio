"use client";

import { useState } from "react";
import { createPortal } from "react-dom";
import { ChevronIcon } from "@components/Icons";
import styles from "@components/portfolio.module.css";

// A popup in the middle of the screen, over a dark blurred page. Click outside,
// press Esc or use the close button to shut it. Only render it while it is
// open, since it needs the page to exist.
// With "side", it is a full-height panel that slides in from the right edge instead.
// With "large", it is a roomier popup for long lists, so they scroll less.
// With "wide", it is a big popup, e.g. for the resume PDF. "actions" are
// extra buttons shown beside the close button, e.g. "Download".
export default function Modal({ title, onClose, narrow = false, side = false, wide = false, large = false, compact = false, actions, children }: { title: string; onClose: () => void; narrow?: boolean; side?: boolean; wide?: boolean; large?: boolean; compact?: boolean; actions?: React.ReactNode; children: React.ReactNode }) {
  // For the big popup: show a small down arrow until the reader reaches the
  // bottom once. After that it stays hidden, even when scrolling back up.
  const [hasMore, setHasMore] = useState<boolean>();
  return createPortal(
    <div className={`${styles.modalBackdrop} ${side ? styles.modalBackdropSide : ""}`} onClick={onClose}>
      {/* Focus moves into the popup when it opens, so Esc works straight away. */}
      <div
        className={`${styles.modal} ${narrow ? styles.modalNarrow : ""} ${side ? styles.modalSide : ""} ${wide ? styles.modalWide : ""} ${large ? styles.modalLarge : ""} ${compact ? styles.modalCompact : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        ref={(element) => {
          element?.focus();
          if (element && large && hasMore === undefined) setHasMore(moreBelow(element));
        }}
        onScroll={(event) => hasMore && !moreBelow(event.currentTarget) && setHasMore(false)}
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
        {large && hasMore && (
          <div className={styles.scrollHint}>
            <button
              type="button"
              className={styles.scrollHintButton}
              aria-label="Scroll down"
              onClick={(event) => event.currentTarget.closest("[role=dialog]")?.scrollBy({ top: 300, behavior: "smooth" })}
            >
              <ChevronIcon />
            </button>
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}

// True when there is still content hidden below the visible part of the popup.
function moreBelow(element: HTMLElement) {
  return element.scrollTop + element.clientHeight < element.scrollHeight - 8;
}
