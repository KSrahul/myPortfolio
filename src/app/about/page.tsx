import type { Metadata } from "next";
import { pages, pageMeta } from "@constant";
import About from "@components/About";
import CtaBanner from "@components/CtaBanner";
import styles from "@components/portfolio.module.css";

export default function AboutPage() {
  return (
    <>
      <div className={styles.aurora} aria-hidden><span /></div>
      <About />
      <CtaBanner />
    </>
  );
}

export const metadata: Metadata = pageMeta("About", pages.about, "About Rahul Alam, Senior Frontend Engineer with 9+ years of experience building and modernizing web platforms with React and Next.js.");
