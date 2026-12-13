import Link from "next/link";
import { experience, pages } from "@constant";
import { HappyIcon, LaptopAnimIcon } from "@components/Icons";
import CompanyLogo from "@components/CompanyLogo";
import styles from "@components/portfolio.module.css";

// "My Professional Journey": one card per company with the role, the years and
// the main projects. Each card opens that company's page.
// On the home page it has a soft separator line above it (divided); the
// Experience page shows it on its own, with no line.
export default function Journey({ divided = false }: { divided?: boolean }) {
  return (
    <section className={`section ${divided ? "section-divided" : ""}`}>
      <div className="container">
        {/* The heading and its line of text, with an animated picture on the right. */}
        <div className={styles.sectionHead}>
          <div>
            <h2 className="section-title">My Professional <span className="text-gradient">Journey</span></h2>
            <p className="section-subtitle">9+ years of building impactful products, from a startup to leading platforms.</p>
          </div>
          <span className={styles.sectionPicture}><LaptopAnimIcon /></span>
        </div>

        <div className={styles.journeyGrid}>
          {experience.map((job) => (
            // prefetch loads the company page's content ahead of the click, so
            // it opens at once instead of showing the loading blocks.
            <Link key={job.id} href={pages.company(job.id)} prefetch className={`${styles.card} ${styles.journeyCard} ${job.period.endsWith("Present") ? styles.journeyCurrent : ""}`}>
              {/* The job you're in now: a "Current" pill with a pulsing green
                  dot on the card's top edge, and its glowing edge always on. */}
              {job.period.endsWith("Present") && <span className={styles.currentPill}><span className={styles.liveDot} />Current</span>}
              {/* The logo, with the name and the kind of business (e.g. "E-commerce") beside it. */}
              <div className="flex items-center gap-12">
                <CompanyLogo src={job.logo} name={job.company} />
                <div>
                  <h3 className={styles.cardTitle}>{job.company}</h3>
                  <span className={`${styles.cardIndustry} text-muted`}>{job.industry}</span>
                </div>
              </div>
              {/* The role in the same pill as "Frontend Engineer • 9+ Years" on the home page.
                  The role and the years each stay whole, so if the pill is too narrow
                  it breaks at the dot, never in the middle of "2025 – Present". */}
              <span className={`${styles.heroTag} ${styles.roleTag}`}>
                {/* For the job you're in now, the "•" between role and dates is green. */}
                <span className={styles.noWrap}>{job.cardRole ?? job.role}</span>{" "}
                <span className={job.period.endsWith("Present") ? styles.greenDot : ""}>•</span>{" "}
                <span className={styles.noWrap}>{job.shortPeriod}</span>
              </span>
              <p className={`${styles.cardText} text-muted`}>{job.projects.map((project) => project.name).join(" • ")}</p>
              <span className={styles.cardDivider} aria-hidden />
              <span className={`${styles.cardLink} flex items-center gap-8`}>View Projects <HappyIcon /></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
