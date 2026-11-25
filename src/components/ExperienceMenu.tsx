"use client";

import { useState } from "react";
import Link from "next/link";
import { experience, pages } from "@constant";
import { ChevronIcon } from "@components/Icons";
import styles from "@components/portfolio.module.css";

// "Experience" in the top menu, with the list of companies under it. The list
// opens on hover, and closes as soon as you click a link. It can open again
// after the mouse leaves and comes back.
export default function ExperienceMenu() {
  const [closed, setClosed] = useState(false);

  // The clicked link keeps keyboard focus, which would hold the list open.
  function close(event: React.MouseEvent<HTMLAnchorElement>) {
    event.currentTarget.blur();
    setClosed(true);
  }

  return (
    <div className={styles.navDropdown} onMouseLeave={() => setClosed(false)}>
      <Link href={pages.experience} className="flex items-center gap-8" onClick={close}>
        Experience <ChevronIcon />
      </Link>
      <div className={`${styles.navMenu} ${closed ? styles.navMenuClosed : ""}`}>
        {experience.map((job) => (
          <Link key={job.id} href={pages.company(job.id)} prefetch onClick={close}>{job.company}</Link>
        ))}
      </div>
    </div>
  );
}
