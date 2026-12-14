import { profile } from "@constant";
import { TalkAnimIcon } from "@components/Icons";
import CountUp from "@components/CountUp";
import styles from "@components/portfolio.module.css";

// "About Me": your two paragraphs on the left, and three numbers on the right
// (years, best Lighthouse score, industries worked in), all set in constant.ts.
// On a phone the numbers go under the text.
export default function About() {
  return (
    <section id="about" className={`section section-divided ${styles.scrollTarget}`}>
      <div className="container">
        {/* The heading and its line of text, with an animated picture on the right. */}
        <div className={styles.sectionHead}>
          <div>
            <h2 className="section-title">About <span className="text-gradient">Me</span></h2>
            <p className="section-subtitle">How I work, and what I bring to a team</p>
          </div>
          <span className={styles.sectionPicture}><TalkAnimIcon /></span>
        </div>
        <div className={styles.aboutLayout}>
          <div className={`${styles.card} ${styles.glowCard} ${styles.aboutText}`}>
            {profile.about.map((line) => <p key={line} className="text-muted">{line}</p>)}
          </div>
          <div className={styles.aboutFacts}>
            {facts.map((fact) => (
              <div key={fact.label} title={fact.title} className={`${styles.card} ${styles.glowCard} ${styles.aboutFact}`}>
                <CountUp value={fact.value} />
                <span className="text-muted">{fact.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const facts = [
  { value: profile.years.replace(" Years", ""), label: "Years of experience" },
  { value: profile.lighthouse, label: "Lighthouse score" },
  { value: String(profile.industries.length), label: "Industries", title: profile.industries.join(", ") },
];
