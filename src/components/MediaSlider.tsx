"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowIcon, ExpandIcon, PlayIcon } from "@components/Icons";
import styles from "@components/portfolio.module.css";

// A box that shows the recording first, then the pictures. Arrows and a
// full screen button appear when you hover over it. The recording starts with
// a big play button, and its controls only show once you press it. The old
// picture (before) comes last and is labelled, so the new one reads as "After".
export default function MediaSlider({ before, after, video, name, emptyText }: { before?: string; after?: string; video?: string; name: string; emptyText: string }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);

  const slides: Slide[] = [];
  if (video) slides.push({ type: "video" });
  if (after) slides.push({ type: "image", src: after, label: before ? "After" : "" });
  if (before) slides.push({ type: "image", src: before, label: "Before" });

  if (slides.length === 0) {
    return <div className={`${styles.media} ${styles.mediaPlaceholder} text-muted`}>{emptyText}</div>;
  }

  // Moving to another slide also stops the recording.
  function goTo(next: number) {
    setIndex(next);
    setPlaying(false);
  }

  // Full screen for the whole box, or back out of it.
  function toggleFullScreen(event: React.MouseEvent<HTMLButtonElement>) {
    if (document.fullscreenElement) document.exitFullscreen();
    else event.currentTarget.parentElement?.requestFullscreen();
  }

  return (
    <div className={styles.slider}>
      <div className={styles.sliderTrack} style={{ "--index": index } as React.CSSProperties}>
        {slides.map((slide, i) => (
          <div key={i} className={styles.slide}>
            {slide.type === "video" ? (
              playing && i === index ? (
                <video className={styles.slideMedia} src={video} controls autoPlay />
              ) : (
                <button type="button" className={styles.playButton} aria-label={`Play the ${name} recording`} onClick={() => setPlaying(true)}>
                  <span className={styles.playCircle}><PlayIcon /></span>
                </button>
              )
            ) : (
              <>
                <Image src={slide.src} alt={`${name} ${slide.label}`.trim()} width={960} height={540} className={styles.slideMedia} />
                {slide.label && <span className={styles.slideLabel}>{slide.label}</span>}
              </>
            )}
          </div>
        ))}
      </div>

      <button type="button" className={styles.fullScreenButton} aria-label="Full screen" onClick={toggleFullScreen}><ExpandIcon /></button>

      {slides.length > 1 && (
        <>
          {index > 0 && <button type="button" className={`${styles.sliderArrow} ${styles.sliderPrev}`} aria-label="Previous" onClick={() => goTo(index - 1)}><ArrowIcon /></button>}
          {index < slides.length - 1 && <button type="button" className={`${styles.sliderArrow} ${styles.sliderNext}`} aria-label="Next" onClick={() => goTo(index + 1)}><ArrowIcon /></button>}
        </>
      )}
    </div>
  );
}

type Slide = { type: "video" } | { type: "image"; src: string; label: string };
