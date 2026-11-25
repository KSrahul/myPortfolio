import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import CompanyLogo from "@components/CompanyLogo";
import ProjectShowcase from "@components/ProjectShowcase";
import MediaSlider from "@components/MediaSlider";
import WorkDetails from "@components/WorkDetails";
import CtaBanner from "@components/CtaBanner";
import { ArrowIcon, CheckIcon } from "@components/Icons";
import { experience, pages, type Company } from "@constant";
import styles from "@components/portfolio.module.css";

// One company's page (e.g. /experience/snapdeal): the role, the projects as
// tabs, the performance wins, and how it was built with its impact.
// The parts that don't depend on which company it is (the back link and the
// closing banner) show at once; the company's own content sits in a Suspense
// boundary, as Next.js needs for anything that reads the address (params), so
// navigating here is never held up.
export default function CompanyPage({ params }: PageProps<"/experience/[company]">) {
  return (
    <>
      <div className={`container ${styles.companyHead}`}>
        <Link href={pages.experience} className={`${styles.backLink} flex items-center gap-8 text-muted`}>
          <span className={styles.backArrow}><ArrowIcon /></span> Back to Experience
        </Link>
      </div>
      <Suspense fallback={<CompanySkeleton />}>
        <CompanyContent params={params} />
      </Suspense>
      <CtaBanner />
    </>
  );
}

// The company's own content, read from the address.
async function CompanyContent({ params }: { params: PageProps<"/experience/[company]">["params"] }) {
  const job = findCompany((await params).company);
  if (!job) notFound();

  return (
    <>
      <section>
        <div className="container">
          <div className={styles.companyHeader}>
            <div>
              <div className={`${styles.companyTitleRow} flex items-center`}>
                <CompanyLogo src={job.logo} name={job.company} large />
                <div>
                  <h1 className={styles.companyName}>
                    {/* The name opens the company's page in a new tab. */}
                    <a href={job.link.url} target="_blank" rel="noopener noreferrer" title={job.link.label} className={styles.companyNameLink}>
                      {job.company}
                      <span className={styles.companyNameArrow}><ArrowIcon /></span>
                    </a>
                  </h1>
                  <span className={`${styles.heroTag} ${styles.roleTag}`}>{job.role} • {job.period}</span>
                </div>
              </div>
              <WorkDetails company={job.company} summary={job.summary} details={job.details} />
            </div>

            {/* The headline numbers, filling the right side of the header. */}
            {job.stats && (
              <div className={styles.statGrid}>
                {job.stats.map((stat) => (
                  <div key={stat.label} className={`${styles.card} ${styles.statCard}`}>
                    <strong>{stat.value}</strong>
                    <span className="text-muted">{stat.label}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <ProjectShowcase projects={job.projects} />

      <section className={`section ${styles.companySection}`}>
        <div className={`container ${styles.insightGrid}`}>
          <div className={styles.card}>
            <h2 className={styles.cardTitle}>{job.impact ? "How It Was Built & Impact" : "How It Was Built"}</h2>
            <div className={styles.archRow}>
              {job.architecture.map((step) => (
                <div key={step.name} className={styles.archBox}>
                  <strong>{step.name}</strong>
                  <span className="text-muted">{step.detail}</span>
                </div>
              ))}
            </div>
            {job.impact && (
              <div className={styles.impactGrid}>
                {job.impact.map((item) => (
                  <div key={item.group}>
                    <h3 className={styles.impactTitle}>{item.group}</h3>
                    <ul className={styles.checkList}>
                      {item.points.map((point, i) => <li key={i} className="flex items-center gap-8"><CheckIcon /> {point}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>

          {job.performance && (
            <div className={styles.card}>
              <h2 className={styles.cardTitle}>Page Speed</h2>
              <div className={styles.perfLayout}>
                <div className={`${styles.perfRow} flex items-center`}>
                  {/* The ring fills to the score, e.g. 95 = 95% of the circle. */}
                  <div className={styles.scoreRing} style={{ "--score": job.performance.score } as React.CSSProperties}>
                    <span>{job.performance.score}%</span>
                  </div>
                  <ul className={styles.checkList}>
                    {[job.performance.label, ...job.performance.points].map((point, i) => (
                      <li key={i} className="flex items-center gap-8"><CheckIcon /> {point}</li>
                    ))}
                  </ul>
                </div>
                <MediaSlider before={job.performance.before} after={job.performance.after} video={job.performance.video} name="Page speed" emptyText="Lighthouse screenshots coming soon" />
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

// Grey blocks in the shape of the company page, shown for the moment its
// content is loading (only if it wasn't already prefetched).
function CompanySkeleton() {
  return (
    <div className="container">
      <div className={`${styles.skeleton} ${styles.skeletonTitle}`} />
      <div className={`${styles.skeleton} ${styles.skeletonLine}`} />
      <div className={`${styles.skeleton} ${styles.skeletonBlock}`} />
    </div>
  );
}

// Build one page per company when the site is built. Any other company name in
// the address shows the 404 page (see notFound above).
export function generateStaticParams() {
  return experience.map((job) => ({ company: job.id }));
}

export async function generateMetadata({ params }: PageProps<"/experience/[company]">): Promise<Metadata> {
  const job = findCompany((await params).company);
  return job ? { title: job.company, description: job.summary } : {};
}

function findCompany(id: string): Company | undefined {
  return experience.find((job) => job.id === id);
}
