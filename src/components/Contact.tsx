import { ways } from "@components/ContactDetails";
import { profile } from "@constant";
import styles from "@components/portfolio.module.css";

// The Contact part at the end of the home page: the purple banner, with
// email, phone and LinkedIn as white buttons inside it. The LinkedIn button
// just says "LinkedIn", as its full address is long.
export default function Contact() {
  return (
    <section id="contact" className={`section ${styles.scrollTarget}`}>
      <div className="container">
        <div className={styles.ctaBanner}>
          <h2 className={styles.ctaTitle}>Let&apos;s Build Something Great Together</h2>
          <p className={styles.ctaText}>Open to Senior Frontend roles and interesting product work. Based in {profile.location}.</p>
          <div className={styles.contactButtons}>
            {ways.map((way) => (
              <a key={way.label} href={way.href} {...(way.newTab && { target: "_blank", rel: "noopener noreferrer" })} className={`btn ${styles.ctaButton}`} aria-label={`${way.label}: ${way.value}`}>
                {way.icon} {way.label === "LinkedIn" ? way.label : way.value}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
