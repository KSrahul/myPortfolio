import type { Metadata } from "next";
import { pages, pageMeta } from "@constant";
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

export const metadata: Metadata = pageMeta("Contact", pages.contact, "Contact Rahul Alam, Senior Frontend Engineer in Gurgaon, India, by email, phone or LinkedIn.");
