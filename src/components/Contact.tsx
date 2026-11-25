import ContactDetails from "@components/ContactDetails";
import styles from "@components/portfolio.module.css";

// The Contact page: a heading and the same contact details as the popup.
export default function Contact() {
  return (
    <section className="section">
      <div className="container">
        <div className={`${styles.card} ${styles.contactCard}`}>
          <h2 className="section-title">Let&apos;s build something together</h2>
          <p className="section-subtitle">Open to frontend roles and interesting product work.</p>
          <div className={styles.contactPanel}>
            <ContactDetails />
          </div>
        </div>
      </div>
    </section>
  );
}
