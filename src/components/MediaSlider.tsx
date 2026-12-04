"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowIcon, ExpandIcon, PlayIcon } from "@components/Icons";
import styles from "@components/portfolio.module.css";

// A box that shows the recording first, then the pictures. The arrows and the
// full screen button always show. The recording starts with a big play button,
// and its controls only show once you press it. The old picture (before) comes
// last and is labelled, so the new one reads as "After". A full page capture
// (fullPage) shows the whole page, scrolled inside the box like a browser.
export default function MediaSlider({ before, after, afterLabel, afterFullPage, gallery, video, poster, ratio, name, emptyText }: MediaSliderProps) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  // Whether the started recording is paused (it shows the play icon then).
  const [paused, setPaused] = useState(false);
  // Whether the box is in full screen, where the recording shows its controls.
  const [fullScreen, setFullScreen] = useState(false);
  // iPhone Safari can't put a box in full screen, so there the box covers the
  // screen itself instead.
  const [covering, setCovering] = useState(false);
  const isFull = fullScreen || covering;

  const slides: Slide[] = [];
  if (video) slides.push({ type: "video" });
  if (after) slides.push({ type: "image", src: after, label: afterLabel || (before ? "After" : ""), fullPage: afterFullPage });
  // Any more pictures come next, in the order given.
  gallery?.forEach((picture) => slides.push({ type: "image", src: picture.src, label: picture.label || "", fullPage: picture.fullPage }));
  if (before) slides.push({ type: "image", src: before, label: "Before" });

  if (slides.length === 0) {
    return <div className={`${styles.media} ${styles.mediaPlaceholder} text-muted`}>{emptyText}</div>;
  }

  // Moving to another slide also stops the recording.
  function goTo(next: number) {
    setIndex(next);
    setPlaying(false);
    setPaused(false);
  }

  // Pause the recording, or carry on (from the start again once it has ended).
  function togglePlay(videoElement: HTMLVideoElement) {
    if (videoElement.paused) videoElement.play();
    else videoElement.pause();
  }

  // The ← and → keys go to the previous and next slide, once the box has been
  // clicked or is in full screen.
  function handleKeys(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape" && covering) setCovering(false);
    else if (event.key === "ArrowLeft" && index > 0) goTo(index - 1);
    else if (event.key === "ArrowRight" && index < slides.length - 1) goTo(index + 1);
    else return;
    event.preventDefault();
  }

  // An arrow button can disappear at the first or last slide, so the box takes
  // the focus back. That way the keys still work after clicking the arrows.
  function clickArrow(event: React.MouseEvent<HTMLButtonElement>, next: number) {
    event.currentTarget.parentElement?.focus();
    goTo(next);
  }

  // Full screen for the whole box, or back out of it. Where the browser can't
  // do it (iPhone Safari), the box covers the screen instead.
  function toggleFullScreen(event: React.MouseEvent<HTMLButtonElement>) {
    const box = event.currentTarget.parentElement;
    if (document.fullscreenElement) document.exitFullscreen();
    else if (covering) setCovering(false);
    else if (box?.requestFullscreen) box.requestFullscreen();
    else setCovering(true);
  }

  return (
    // tabIndex -1 lets a click anywhere in the box give it the focus, so the
    // arrow keys work, without adding an extra stop when tabbing.
    // The box notes when it goes in or out of full screen, also when Esc is
    // pressed, so the recording's controls show only in full screen.
    <div
      className={`${styles.slider} ${covering ? styles.sliderCover : ""}`}
      tabIndex={-1}
      onKeyDown={handleKeys}
      ref={(element) => { if (element) element.onfullscreenchange = () => setFullScreen(document.fullscreenElement === element); }}
      style={ratio ? ({ "--ratio": ratio } as React.CSSProperties) : undefined}>
      <div className={styles.sliderTrack} style={{ "--index": index } as React.CSSProperties}>
        {slides.map((slide, i) => (
          <div key={i} className={styles.slide}>
            {slide.type === "video" ? (
              playing && i === index ? (
                // In the box there's no controls bar: clicking the recording
                // pauses it and shows the play icon; clicking again carries on.
                // In full screen the usual controls show (play, progress bar,
                // time, sound), and they handle clicks themselves.
                <>
                  <video
                    className={`${styles.slideMedia} ${styles.playingVideo}`}
                    src={video}
                    poster={poster}
                    autoPlay
                    playsInline
                    controls={isFull}
                    tabIndex={0}
                    aria-label={`${name} recording, ${paused ? "paused" : "playing"}. Press to ${paused ? "play" : "pause"}.`}
                    onClick={(e) => { if (!isFull) togglePlay(e.currentTarget); }}
                    onKeyDown={(e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); togglePlay(e.currentTarget); } }}
                    onPlay={() => setPaused(false)}
                    onPause={() => setPaused(true)}
                  />
                  {paused && !isFull && <span className={`${styles.playCircle} ${styles.pausedIcon}`} aria-hidden><PlayIcon /></span>}
                </>
              ) : (
                // The recording's first frame (when given) sits behind the play
                // button, so the box isn't empty before it's played.
                <button type="button" className={styles.playButton} aria-label={`Play the ${name} recording`} onClick={() => setPlaying(true)}>
                  {poster && <Image src={poster} alt="" fill sizes="(max-width: 900px) 100vw, 640px" className={styles.posterImage} />}
                  <span className={styles.playCircle}><PlayIcon /></span>
                </button>
              )
            ) : slide.fullPage ? (
              // The whole page at the box's width; scroll inside the box to see
              // all of it.
              <>
                <div className={styles.pageScroll} tabIndex={0} aria-label={`${name} ${slide.label} (scroll to see the full page)`.trim()}>
                  {/* Served as is (not resized), so the page's text stays sharp,
                      also in full screen. The real size comes from the file. */}
                  {/* Once loaded, the picture's shape is kept on it, so full
                      screen can size a short capture to fill the screen. */}
                  <Image
                    src={slide.src}
                    alt={`${name} ${slide.label}`.trim()}
                    width={2280}
                    height={9000}
                    unoptimized
                    className={styles.pageImage}
                    onLoad={(e) => e.currentTarget.style.setProperty("--page-ratio", String(e.currentTarget.naturalWidth / e.currentTarget.naturalHeight))}
                  />
                </div>
                <span className={styles.slideLabel}>{slide.label ? `${slide.label} · Scroll ↓` : "Scroll ↓"}</span>
              </>
            ) : (
              <>
                {/* Served as is (not shrunk), so small text in screenshots
                    stays sharp, also in full screen. */}
                <Image src={slide.src} alt={`${name} ${slide.label}`.trim()} width={2400} height={1260} unoptimized className={styles.slideMedia} />
                {slide.label && <span className={styles.slideLabel}>{slide.label}</span>}
              </>
            )}
          </div>
        ))}
      </div>

      <button type="button" className={styles.fullScreenButton} aria-label="Full screen" onClick={toggleFullScreen}><ExpandIcon /></button>

      {slides.length > 1 && (
        <>
          {index > 0 && <button type="button" className={`${styles.sliderArrow} ${styles.sliderPrev}`} aria-label="Previous" onClick={(e) => clickArrow(e, index - 1)}><ArrowIcon /></button>}
          {index < slides.length - 1 && <button type="button" className={`${styles.sliderArrow} ${styles.sliderNext}`} aria-label="Next" onClick={(e) => clickArrow(e, index + 1)}><ArrowIcon /></button>}
        </>
      )}
    </div>
  );
}

type Slide = { type: "video" } | { type: "image"; src: string; label: string; fullPage?: boolean };

interface MediaSliderProps {
  before?: string;
  after?: string;
  // A label for the "after" picture in place of "After", e.g. "Home page".
  afterLabel?: string;
  // The "after" picture is a full page capture, shown scrollable.
  afterFullPage?: boolean;
  // More pictures, shown after the "after" one. fullPage marks a full page
  // capture, shown scrollable.
  gallery?: { src: string; label?: string; fullPage?: boolean }[];
  video?: string;
  poster?: string;
  // The box's shape, e.g. "3456 / 1812", when the recording isn't 16:9.
  ratio?: string;
  name: string;
  emptyText: string;
}
