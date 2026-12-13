"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { experience, pages } from "@constant";
import { MenuIcon } from "@components/Icons";
import Modal from "@components/Modal";
import CompanyLogo from "@components/CompanyLogo";
import useActiveLink from "@components/useActiveLink";
import styles from "@components/portfolio.module.css";
// The menu button on phones and tablets, where the top menu links are hidden.
// It opens a popup with every page, and the company pages under "Experience".
// Picking a page closes it.
export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const close = () => setOpen(false);
  // The page, or the part of the home page, you are on is shown in purple.
  const active = useActiveLink();
  const linkClass = (href: string) => `${styles.mobileLink} ${active === href ? styles.mobileLinkActive : ""}`;
  return (
    <>
      <button type="button" className={`${styles.themeToggle} ${styles.menuButton}`} aria-label="Open menu" onClick={() => setOpen(true)}>
        <MenuIcon />
      </button>
      {open && (
        <Modal title="Menu" side onClose={close}>
          <nav className={styles.mobileNav}>
            <Link href={pages.home} className={linkClass(pages.home)} onClick={close}>Home</Link>
            <Link href={pages.experience} className={linkClass(pages.experience)} onClick={close}>Experience</Link>
            {/* The company pages, each with its logo and years, grouped under "Experience". */}
            <div className={styles.mobileCompanies}>
              {experience.map((job) => (
                <Link key={job.id} href={pages.company(job.id)} className={`${styles.mobileCompany} ${pathname === pages.company(job.id) ? styles.mobileLinkActive : ""}`} onClick={close}>
                  <CompanyLogo src={job.logo} name={job.company} />
                  <span>
                    {job.company}
                    {/* A pulsing green dot beside the company you work at now. */}
                    {job.period.endsWith("Present") && <span className={styles.liveDot} />}
                    <span className={styles.mobileCompanyYears}>{job.shortPeriod}</span>
                  </span>
                </Link>
              ))}
            </div>
            <Link href={pages.skills} className={linkClass(pages.skills)} onClick={close}>Skills</Link>
            <Link href={pages.about} className={linkClass(pages.about)} onClick={close}>About</Link>
            <Link href={pages.contact} className={linkClass(pages.contact)} onClick={close}>Contact</Link>
          </nav>
        </Modal>
      )}
    </>
  );
}
