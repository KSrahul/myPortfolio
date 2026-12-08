"use client";
import { useState } from "react";
import { profile } from "@constant";
import { DownloadIcon } from "@components/Icons";
// The "Download Resume" button, used in the top bar, the home page and the
// Contact page. While hovered its arrow bounces; once clicked it shows a tick
// for a moment, as the file downloads (see "is-downloaded" in globals.css).
export default function ResumeLink({ className, children }: { className: string; children: React.ReactNode }) {
  const [downloaded, setDownloaded] = useState(false);
  function showTick() {
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2500);
  }
  return (
    <a href={profile.resumeUrl} download aria-label="Download Resume" title="Download PDF" className={`${className} ${downloaded ? "is-downloaded" : ""}`} onClick={showTick}>
      {children} <DownloadIcon />
    </a>
  );
}
