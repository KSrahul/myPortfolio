import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import CompanyLogo from "@components/CompanyLogo";
import ProjectShowcase from "@components/ProjectShowcase";
import MediaSlider from "@components/MediaSlider";
import WorkDetails from "@components/WorkDetails";
import TechTools from "@components/TechTools";
import CtaBanner from "@components/CtaBanner";
import { ArrowIcon, CheckIcon } from "@components/Icons";
import { experience, pages, pageMeta, siteUrl, type Company } from "@constant";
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
  // Whether this is the job you're in now (its dates end in "Present").
  const current = job.period.endsWith("Present");
  // Tells Google where this page sits (Home › Experience › company), so the
  // search result shows that path instead of the plain address.
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Experience", item: `${siteUrl}${pages.experience}` },
      { "@type": "ListItem", position: 3, name: job.company, item: `${siteUrl}${pages.company(job.id)}` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs).replace(/</g, "\\u003c") }} />
      <section>
        <div className="container">
          <div className={styles.companyHeader}>
            <div>
              <div className={`${styles.companyTitleRow} flex items-center`}>
                <CompanyLogo src={job.logo} name={job.company} large />
                {/* The name, then the role and dates on a quiet line under it. */}
                <div className={styles.companyNameBlock}>
                  <h1 className={styles.companyName}>
                    {/* The name opens the company's page in a new tab. */}
                    <a href={job.link.url} target="_blank" rel="noopener noreferrer" title={job.link.label} className={styles.companyNameLink}>
                      {/* The last word and the arrow never split, so the arrow
                          is never left alone on its own line. */}
                      {job.company.split(" ").slice(0, -1).join(" ")}{" "}
                      <span className={styles.nameEnd}>
                        {job.company.split(" ").at(-1)}
                        <span className={styles.companyNameArrow}><ArrowIcon /></span>
                      </span>
                    </a>
                  </h1>
                  {/* For the job you're in now, the dates are green with a green dot
                      in place of the grey one, as on the Experience cards. */}
                  <p className={`${styles.roleLine} ${current ? styles.roleLineCurrent : ""}`}>
                    <strong>{job.role}</strong>
                    <span className={current ? styles.currentJob : "text-muted"}>{job.period}</span>
                  </p>
                </div>
                {/* On the right: the kind of business, e.g. "E-commerce". */}
                <span className={styles.titleBadge}>{job.industry}</span>
              </div>
              <WorkDetails company={job.company} summary={job.summary} details={job.details} tech={job.tech} />
            </div>

            {/* The headline numbers, filling the right side of the header. A
                number with a target is a link that scrolls to its section. */}
            {job.stats && (
              <div className={styles.statGrid}>
                {job.stats.map((stat) => {
                  const content = (
                    <>
                      <strong>{stat.value}</strong>
                      <span className="text-muted">{stat.label}</span>
                    </>
                  );
                  return stat.target ? (
                    <a key={stat.label} href={`#${stat.target}`} className={`${styles.card} ${styles.statCard}`}>{content}</a>
                  ) : (
                    <div key={stat.label} className={`${styles.card} ${styles.statCard}`}>{content}</div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>

      <ProjectShowcase projects={job.projects} demoNote={job.demoNote} />

      <section className={`section ${styles.companySection}`}>
        <div className={`container ${styles.insightGrid}`}>
          <div className={styles.card}>
            <div className="flex items-center justify-between gap-12 flex-wrap">
              <h2 className={styles.cardTitle}>{job.impact ? "How It Was Built & Impact" : "How It Was Built"}</h2>
              {job.tech && <TechTools company={job.company} tech={job.tech} />}
            </div>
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
                  <div key={item.group} className={styles.impactCard}>
                    <h3 className={`${styles.impactTitle} flex items-center justify-between gap-12`}>
                      {item.group}
                      {item.status && <span className={styles.statusPill}>{item.status}</span>}
                    </h3>
                    <ul className={styles.checkList}>
                      {item.points.map((point, i) => <li key={i} className="flex items-center gap-8"><CheckIcon /> {point}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>

          {job.performance && (
            <div id="performance" className={`${styles.card} ${styles.scrollTarget}`}>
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
                {/* The Lighthouse reports on the same drawn laptop as Featured Projects. */}
                <div className={`${styles.laptop} ${styles.speedLaptop}`}>
                  <div className={styles.laptopScreen}>
                    <MediaSlider before={job.performance.before} after={job.performance.after} afterLabel={job.performance.afterLabel} gallery={job.performance.gallery} video={job.performance.video} name="Page speed" emptyText="Lighthouse screenshots coming soon" />
                  </div>
                  <div className={styles.laptopBase} aria-hidden />
                </div>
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
  return job ? pageMeta(job.company, pages.company(job.id), job.summary) : {};
}

function findCompany(id: string): Company | undefined {
  return experience.find((job) => job.id === id);
}
