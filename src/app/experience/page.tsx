import type { Metadata } from "next";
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

export const metadata: Metadata = { title: "Experience" };
