import { profile } from "@constant";
import styles from "@components/portfolio.module.css";

// A short paragraph or two about you.
export default function About() {
  return (
    <section className="section">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className={`${styles.card} ${styles.aboutCard}`}>
          {profile.about.map((line) => <p key={line} className="text-muted">{line}</p>)}
        </div>
      </div>
    </section>
  );
}
