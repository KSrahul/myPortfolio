import type { Metadata } from "next";
import Contact from "@components/Contact";
import styles from "@components/portfolio.module.css";

export default function ContactPage() {
  return (
    <>
      <div className={styles.aurora} aria-hidden><span /></div>
      <Contact />
    </>
  );
}

export const metadata: Metadata = { title: "Contact" };
