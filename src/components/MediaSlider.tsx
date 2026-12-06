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
export default function MediaSlider({ before, after, afterLabel, afterFullPage, gallery, video, poster, ratio, name, emptyText, intro }: MediaSliderProps) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  // Whether the note shown before the recording (intro) is on screen.
  const [showingIntro, setShowingIntro] = useState(false);
  // Whether that note's countdown is paused (by clicking the note).
  const [introPaused, setIntroPaused] = useState(false);
  function startAfterIntro() {
    setShowingIntro(false);
    setIntroPaused(false);
    setPlaying(true);
  }
  // Whether the started recording is paused (it shows the play icon then).
  const [paused, setPaused] = useState(false);
  // Whether the box is in full screen, where the recording shows its controls.
  const [fullScreen, setFullScreen] = useState(false);
  // iPhone Safari can't put a box in full screen, so there the box covers the
  // screen itself instead.
  const [covering, setCovering] = useState(false);
  const isFull = fullScreen || covering;
  // How far a picture is zoomed in, in full screen (1 = fits the screen).
  const [zoom, setZoom] = useState(1);
  const shownZoom = isFull ? zoom : 1;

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
    setShowingIntro(false);
    setIntroPaused(false);
    setPaused(false);
    setZoom(1);
  }

  // Zooms the picture to `next`, keeping the spot under the pointer (x, y on
  // the screen) in place. The picture's box scrolls, so once zoomed in, it's
  // moved around by scrolling (two fingers on a trackpad).
  function zoomAt(area: HTMLElement, x: number, y: number, next: number) {
    const target = Math.min(5, Math.max(1, next));
    const rect = area.getBoundingClientRect();
    const spotX = area.scrollLeft + x - rect.left;
    const spotY = area.scrollTop + y - rect.top;
    const grow = target / shownZoom;
    setZoom(target);
    // Once the picture has its new size, scroll so the same spot is under the pointer.
    requestAnimationFrame(() => {
      area.scrollLeft = spotX * grow - (x - rect.left);
      area.scrollTop = spotY * grow - (y - rect.top);
    });
  }

  // The scrolling box around the picture under the pointer, or nothing when
  // it isn't a picture (e.g. the recording) or the box isn't in full screen.
  function pictureArea(target: EventTarget | null) {
    if (!isFull || !(target instanceof Element) || !target.closest("img")) return null;
    return target.closest<HTMLElement>(`.${styles.pageScroll}`) ?? target.closest<HTMLElement>(`.${styles.slide}`);
  }

  // A two-finger pinch on a trackpad (or Ctrl + mouse wheel) zooms the picture
  // in full screen, where the browser's own pinch zoom doesn't work.
  function handleWheel(event: WheelEvent) {
    const area = event.ctrlKey ? pictureArea(event.target) : null;
    if (!area) return;
    event.preventDefault();
    zoomAt(area, event.clientX, event.clientY, shownZoom * Math.exp(-event.deltaY * 0.01));
  }

  // A double-click zooms in on that spot, and another zooms back out.
  function handleDoubleClick(event: React.MouseEvent<HTMLDivElement>) {
    const area = pictureArea(event.target);
    if (area) zoomAt(area, event.clientX, event.clientY, shownZoom > 1 ? 1 : 2.5);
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
    setZoom(1);
    if (document.fullscreenElement) document.exitFullscreen();
    else if (covering) setCovering(false);
    else if (box?.requestFullscreen) box.requestFullscreen();
    else setCovering(true);
  }

  return (
    // tabIndex -1 lets a click anywhere in the box give it the focus, so the
    // arrow keys work, without adding an extra stop when tabbing.
    // The box notes when it goes in or out of full screen, also when Esc is
    // pressed, so the recording's controls show only in full screen. It also
    // listens for the trackpad pinch, in a way that can hold back the
    // browser's own zoom (React's onWheel can't).
    <div
      className={`${styles.slider} ${covering ? styles.sliderCover : ""}`}
      tabIndex={-1}
      onKeyDown={handleKeys}
      onDoubleClick={handleDoubleClick}
      ref={(element) => {
        if (!element) return;
        element.onfullscreenchange = () => { setFullScreen(document.fullscreenElement === element); setZoom(1); };
        element.addEventListener("wheel", handleWheel, { passive: false });
        return () => element.removeEventListener("wheel", handleWheel);
      }}
      style={{ ...(ratio && { "--ratio": ratio }), "--zoom": shownZoom } as React.CSSProperties}>
      <div className={styles.sliderTrack} style={{ "--index": index } as React.CSSProperties}>
        {slides.map((slide, i) => (
          <div key={i} className={`${styles.slide} ${shownZoom > 1 && i === index ? styles.slideZoomed : ""}`}>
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
                <>
                  <button type="button" className={styles.playButton} aria-label={`Play the ${name} recording`} onClick={() => (intro ? setShowingIntro(true) : setPlaying(true))}>
                    {/* The still is the first big thing seen in the laptop, so it loads straight away. */}
                    {poster && <Image src={poster} alt="" fill sizes="(max-width: 900px) 100vw, 640px" loading="eager" fetchPriority="high" className={styles.posterImage} />}
                    <span className={styles.playCircle}><PlayIcon /></span>
                  </button>
                  {/* Before the recording starts, a short note (e.g. that it uses
                      dummy data) shows over it. The bar fills in about 3 seconds,
                      then the recording plays; "Skip" plays it at once. */}
                  {/* Clicking the card pauses the bar, so the note can be read
                      at leisure; clicking again carries on. */}
                  {showingIntro && i === index && (
                    <div className={`${styles.introCard} ${introPaused ? styles.introPaused : ""}`} role="status" onClick={() => setIntroPaused(!introPaused)}>
                      <span className={styles.introLabel}>Before you watch</span>
                      <p>{intro}</p>
                      <span className={styles.introBar} onAnimationEnd={startAfterIntro} aria-hidden />
                      <span className={styles.introHint}>{introPaused ? "Paused · click to continue" : "Click to pause"}</span>
                      <button type="button" className={styles.introSkip} onClick={(e) => { e.stopPropagation(); startAfterIntro(); }}>Skip</button>
                    </div>
                  )}
                </>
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
  // A short note shown over the recording for a moment before it plays.
  intro?: string;
}
