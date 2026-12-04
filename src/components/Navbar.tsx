import Link from "next/link";
import { profile, pages } from "@constant";
import { DownloadIcon } from "@components/Icons";
import ExperienceMenu from "@components/ExperienceMenu";
import ThemeToggle from "@components/ThemeToggle";
import MobileMenu from "@components/MobileMenu";
import styles from "@components/portfolio.module.css";

// The bar at the top: logo and name on the left, the menu in the middle, and
// the resume button with the light / dark switch on the right. "Experience"
// opens a list of the company pages on hover.
export default function Navbar() {
  return (
    <header className={styles.navbar}>
      <nav className="container flex items-center justify-between">
        <Link href={pages.home} className="flex items-center gap-12">
          <span className={styles.logo}>{profile.initials}</span>
          <span className={styles.navName}>{profile.name}</span>
        </Link>

        <div className={`${styles.navLinks} flex items-center`}>
          <Link href={pages.home}>Home</Link>
          <ExperienceMenu />
          <Link href={pages.skills}>Skills</Link>
          <Link href={pages.about}>About</Link>
          <Link href={pages.contact}>Contact</Link>
        </div>

        <div className="flex items-center gap-12">
          <a href={profile.resumeUrl} download aria-label="Download Resume" className={`btn ${styles.navResume}`}>
            <span className={styles.navResumeText}>Download Resume</span> <DownloadIcon />
          </a>
          <ThemeToggle />
          <MobileMenu />
        </div>
      </nav>
    </header>
  );
}
