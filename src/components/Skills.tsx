import { skills } from "@constant";
import { CodeAnimIcon } from "@components/Icons";
import styles from "@components/portfolio.module.css";

// The skills as a grid of boxes, one per group, each with a small dot, its
// name, how many skills it has, and its skills, in pairs of half-width
// boxes (see .skillsBento).
export default function Skills() {
  return (
    <section id="skills" className={`section section-divided ${styles.scrollTarget}`}>
      <div className="container">
        {/* The heading and its line of text, with an animated picture on the right. */}
        <div className={styles.sectionHead}>
          <div>
            <h2 className="section-title">My <span className="text-gradient">Skills</span></h2>
            <p className="section-subtitle">Core stack, frontend architecture, security, analytics, delivery &amp; modern AI workflows</p>
          </div>
          <span className={styles.sectionPicture}><CodeAnimIcon /></span>
        </div>
        <div className={styles.skillsBento}>
          {skills.map((group) => (
            <div key={group.group} className={`${styles.card} ${styles.glowCard} ${styles.skillBox}`}>
              <div className="flex items-center gap-8">
                <h3 className={styles.skillName}>{group.group}</h3>
                <span className={`${styles.skillCount} text-muted`}>{group.items.length}</span>
              </div>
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
