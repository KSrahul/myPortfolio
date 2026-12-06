"use client";

import { useState } from "react";
import MediaSlider from "@components/MediaSlider";
import { ArrowIcon, CheckIcon, DocIcon, HappyIcon, PlayIcon } from "@components/Icons";
import CaseStudyDrawer from "@components/CaseStudyDrawer";
import Modal from "@components/Modal";
import type { Project } from "@constant";
import styles from "@components/portfolio.module.css";

// "Featured Projects" on a company page: tabs for each project, then the
// picked project's screen (with a Before | After switch), summary, features
// and tech stack.
export default function ProjectShowcase({ projects, demoNote }: { projects: Project[]; demoNote?: string }) {
  const [activeId, setActiveId] = useState(projects[0]?.id);
  const [caseStudyOpen, setCaseStudyOpen] = useState(false);
  const [sitesOpen, setSitesOpen] = useState(false);
  const index = Math.max(0, projects.findIndex((project) => project.id === activeId));
  const project = projects[index];
  if (!project) return null;
  const links = project.links ?? [];

  return (
    <section id="projects" className={`section ${styles.companySection} ${styles.scrollTarget}`}>
      <div className="container">
        <div className={`${styles.showcaseHead} flex items-center justify-between`}>
          <h2 className={styles.sectionHeading}>Featured Projects</h2>
          {projects.length > 1 && (
            // The purple pill slides under the picked tab. The tabs are all the
            // same width, so it moves one tab width for each step.
            <div className={styles.tabs} role="tablist" style={{ "--tab-count": projects.length, "--tab-index": index } as React.CSSProperties}>
              <span className={styles.tabPill} aria-hidden />
              {projects.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={item.id === project.id}
                  className={`${styles.tab} ${item.id === project.id ? styles.tabActive : ""}`}
                  onClick={() => setActiveId(item.id)}
                >
                  {item.name}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className={styles.featured}>
          {/* A project with no pictures but several live sites shows a box
              with a "View Projects" button that opens the list of sites. */}
          {/* The screen sits inside a drawn laptop: a dark frame with a camera
              dot on top, and the thin base below. */}
          <div className={styles.laptop}>
            <div className={styles.laptopScreen}>
              {!project.video && !project.image && !project.gallery && links.length > 1 ? (
                <div className={`${styles.media} ${styles.mediaPlaceholder} ${styles.sitesBox}`}>
                  <strong className={styles.sitesCount}>{links.length}</strong>
                  <span className="text-muted">brand websites</span>
                  <button type="button" className="btn btn-fill" onClick={() => setSitesOpen(true)}>
                    View Projects <HappyIcon />
                  </button>
                </div>
              ) : (
                <MediaSlider key={project.id} before={project.before} after={project.image} afterLabel={project.imageLabel} afterFullPage={project.imageFullPage} gallery={project.gallery} video={project.video} poster={project.poster} ratio={project.mediaRatio} name={project.name} emptyText={`${project.name} screenshot coming soon`} intro={demoNote} />
              )}
            </div>
            <div className={styles.laptopBase} aria-hidden />
            {/* A short note under the laptop, e.g. that the recordings use dummy data. */}
            {/* {demoNote && <p className={`${styles.demoNote} text-muted`}>{demoNote}</p>} */}
          </div>
          {/* Every project's text sits in the same spot, with only the picked one
              showing. The column is then as tall as the longest text, so the
              page below doesn't move when another tab is picked. The hidden
              ones can't be clicked or reached with the keyboard. */}
          <div className={styles.infoStack}>
            {projects.map((item, i) => {
              const active = item.id === project.id;
              const itemLinks = item.links ?? [];
              const itemName = `${String(i + 1).padStart(2, "0")}. ${item.name}`;
              return (
                <div key={item.id} className={`${styles.featuredInfo} ${active ? "" : styles.infoHidden}`} aria-hidden={!active} inert={!active}>
                  {/* The name on the left and the Case Study button on the right, on one line. */}
                  <div className={`${styles.featuredHead} flex items-center justify-between gap-12`}>
                    {/* With a live site, the name is a link with a small arrow beside it.
                        With more than one site, it opens a popup listing them. */}
                    <h3 className={styles.featuredTitle}>
                      {itemLinks.length === 1 ? (
                        <a href={itemLinks[0].url} target="_blank" rel="noopener noreferrer" title={itemLinks[0].label} className={styles.companyNameLink}>
                          {itemName} <span className={styles.companyNameArrow}><ArrowIcon /></span>
                        </a>
                      ) : itemLinks.length > 1 ? (
                        <button type="button" className={`${styles.companyNameLink} ${styles.titleButton}`} onClick={() => setSitesOpen(true)}>
                          {itemName} <span className={styles.companyNameArrow}><ArrowIcon /></span>
                        </button>
                      ) : itemName}
                    </h3>
                    {item.caseStudy && <button type="button" className={styles.softBtn} onClick={() => setCaseStudyOpen(true)}><DocIcon /> Case Study</button>}
                  </div>
                  {item.demoUrl && (
                    <div className={`${styles.featuredButtons} flex gap-8`}>
                      <a href={item.demoUrl} target="_blank" rel="noopener noreferrer" className={`btn btn-outline ${styles.smallBtn}`}>Watch Demo <PlayIcon /></a>
                    </div>
                  )}
                  <p className={`${styles.cardText} text-muted`}>{item.title}</p>
                  <ul className={styles.checkList}>
                    {/* Keyed by position: the text can repeat. */}
                    {item.features.map((feature, f) => <li key={f} className="flex items-center gap-8"><CheckIcon /> {feature}</li>)}
                  </ul>
                  {item.stack.length > 0 && (
                    <div className={`${styles.chips} ${styles.stackChips}`}>
                      {item.stack.map((chip, c) => <span key={c} className={styles.chip}>{chip}</span>)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
      {caseStudyOpen && <CaseStudyDrawer project={project} onClose={() => setCaseStudyOpen(false)} />}
      {sitesOpen && links.length > 1 && (
        <Modal title={`${project.name} · live sites`} narrow onClose={() => setSitesOpen(false)}>
          <ul className={styles.modalList}>
            {links.map((link) => (
              <li key={link.url}>
                <a href={link.url} target="_blank" rel="noopener noreferrer" className={styles.siteRow}>
                  <span>
                    <strong>{link.label}</strong>
                    <span className={`${styles.siteUrl} text-muted`}>{link.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}</span>
                  </span>
                  <span className={styles.companyNameArrow}><ArrowIcon /></span>
                </a>
              </li>
            ))}
          </ul>
        </Modal>
      )}
    </section>
  );
}
