import { ContactProfile, ContactWays } from "@components/ContactDetails";
import { SendIcon } from "@components/Icons";
import ResumeLink from "@components/ResumeLink";
import { contact, profile } from "@constant";
import styles from "@components/portfolio.module.css";
// The Contact page, in two columns: on the left a heading, your photo and two
// buttons; on the right a card with email, phone and LinkedIn. On a phone the
// right card moves under the left side.
export default function Contact() {
  return (
    <section className="section">
      <div className={`container ${styles.contactLayout}`}>
        <div>
          <span className={styles.heroTag}>Contact</span>
          <h1 className={styles.contactTitle}>
            Let&apos;s build something <span className={styles.heroHighlight}>together</span>
          </h1>
          <p className={`${styles.contactLead} text-muted`}>Open to Senior Frontend roles and interesting product work.</p>
          <ContactProfile />
          <div className={`${styles.heroButtons} flex gap-12`}>
            <a href={`mailto:${contact.email}`} className="btn btn-fill">Email Me <SendIcon /></a>
            <ResumeLink className="btn btn-outline">Download Resume</ResumeLink>
          </div>
        </div>
        <div className={`${styles.card} ${styles.contactWaysCard}`}>
          <h2 className={styles.cardTitle}>Ways to reach me</h2>
          <ContactWays />
          <p className={`${styles.contactPlace} text-muted`}>Based in {profile.location}</p>
        </div>
      </div>
    </section>
  );
}
