import type { Metadata } from "next";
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

export const metadata: Metadata = { title: "About" };
