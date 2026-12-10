"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { experience, pages } from "@constant";
import { ChevronIcon } from "@components/Icons";
import styles from "@components/portfolio.module.css";

// "Experience" in the top menu, with the list of companies under it. The list
// opens on hover, and closes as soon as you click a link. It can open again
// after the mouse leaves and comes back.
export default function ExperienceMenu() {
  const [closed, setClosed] = useState(false);
  // "Experience" is purple on the Experience page and on every company page,
  // and the company you are looking at is purple in the list.
  const pathname = usePathname();
  const onExperience = pathname.startsWith(pages.experience);

  // The clicked link keeps keyboard focus, which would hold the list open.
  function close(event: React.MouseEvent<HTMLAnchorElement>) {
    event.currentTarget.blur();
    setClosed(true);
  }

  return (
    <div className={styles.navDropdown} onMouseLeave={() => setClosed(false)}>
      <Link href={pages.experience} className={`flex items-center gap-8 ${onExperience ? styles.navActive : ""}`} onClick={close}>
        Experience <ChevronIcon className={styles.navChevron} />
      </Link>
      <div className={`${styles.navMenu} ${closed ? styles.navMenuClosed : ""}`}>
        {experience.map((job) => (
          <Link key={job.id} href={pages.company(job.id)} prefetch className={pathname === pages.company(job.id) ? styles.navActive : ""} onClick={close}>
            {job.company}
            {/* A pulsing green dot beside the company you work at now. */}
            {job.period.endsWith("Present") && <span className={styles.liveDot} title="Currently working here" />}
          </Link>
        ))}
      </div>
    </div>
  );
}
