"use client";

import { useState } from "react";
import MediaSlider from "@components/MediaSlider";
import { CheckIcon, PlayIcon } from "@components/Icons";
import type { Project } from "@constant";
import styles from "@components/portfolio.module.css";

// "Featured Projects" on a company page: tabs for each project, then the
// picked project's screen (with a Before | After switch), summary, features
// and tech stack.
export default function ProjectShowcase({ projects }: { projects: Project[] }) {
  const [activeId, setActiveId] = useState(projects[0]?.id);
  const index = Math.max(0, projects.findIndex((project) => project.id === activeId));
  const project = projects[index];
  if (!project) return null;

  return (
    <section className={`section ${styles.companySection}`}>
      <div className="container">
        <div className={`${styles.showcaseHead} flex items-center justify-between`}>
          <h2 className={styles.sectionHeading}>Featured Projects</h2>
          {projects.length > 1 && (
            <div className={styles.tabs} role="tablist">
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
          <MediaSlider key={project.id} before={project.before} after={project.image} video={project.video} name={project.name} emptyText={`${project.name} screenshot coming soon`} />
          <div className={styles.featuredInfo}>
            <h3 className={styles.featuredTitle}>{String(index + 1).padStart(2, "0")}. {project.name}</h3>
            <p className={`${styles.cardText} text-muted`}>{project.title}</p>
            <ul className={styles.checkList}>
              {/* Keyed by position: the text can repeat. */}
              {project.features.map((feature, i) => <li key={i} className="flex items-center gap-8"><CheckIcon /> {feature}</li>)}
            </ul>
            {project.stack.length > 0 && (
              <div className={`${styles.chips} ${styles.stackChips}`}>
                {project.stack.map((item, i) => <span key={i} className={styles.chip}>{item}</span>)}
              </div>
            )}
            {(project.demoUrl || project.caseStudyUrl) && (
              <div className={`${styles.featuredButtons} flex gap-12`}>
                {project.demoUrl && <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-fill">Watch Demo <PlayIcon /></a>}
                {project.caseStudyUrl && <a href={project.caseStudyUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">Read Case Study</a>}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
