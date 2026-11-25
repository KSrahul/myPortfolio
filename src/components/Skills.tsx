import { skills } from "@constant";
import styles from "@components/portfolio.module.css";

// The skills, grouped into cards (Frontend, Performance, Tools).
export default function Skills() {
  return (
    <section className="section">
      <div className="container">
        <h2 className="section-title">Skills</h2>
        <p className="section-subtitle">The tools I use to build fast, reliable interfaces</p>

        <div className={styles.skillsGrid}>
          {skills.map((group) => (
            <div key={group.group} className={styles.card}>
              <h3 className={styles.cardTitle}>{group.group}</h3>
              <div className={styles.chips}>
                {group.items.map((item) => <span key={item} className={styles.chip}>{item}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
