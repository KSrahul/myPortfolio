import type { Metadata } from "next";
import { pages, pageMeta } from "@constant";
import Journey from "@components/Journey";
import CtaBanner from "@components/CtaBanner";
import styles from "@components/portfolio.module.css";

// The Experience page: every company, each card opening its own page.
export default function ExperiencePage() {
  return (
    <>
      <div className={styles.aurora} aria-hidden><span /></div>
      <Journey />
      <CtaBanner />
    </>
  );
}

export const metadata: Metadata = pageMeta("Experience", pages.experience, "Rahul Alam's work at Snapdeal, EazyDiner and Ampersand Design: platforms built and migrated with React and Next.js, with demos, case studies and Lighthouse results.");
