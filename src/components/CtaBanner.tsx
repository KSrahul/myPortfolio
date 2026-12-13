import GetInTouch from "@components/GetInTouch";
import styles from "@components/portfolio.module.css";

// The purple "Let's Build Something Great Together" strip at the bottom of a
// page, with a button that opens the contact details.
export default function CtaBanner() {
  return (
    // It's the last thing on the page, so it has 56px of space below it.
    <section className={`section ${styles.ctaSection}`}>
      <div className="container">
        <div className={styles.ctaBanner}>
          <h2 className={styles.ctaTitle}>Let&apos;s Build Something Great Together</h2>
          <p className={styles.ctaText}>Open to exciting opportunities in frontend engineering.</p>
          <GetInTouch />
        </div>
      </div>
    </section>
  );
}
