"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { profile, pages } from "@constant";
import useActiveLink from "@components/useActiveLink";
import NavResume from "@components/NavResume";
import ExperienceMenu from "@components/ExperienceMenu";
import ThemeToggle from "@components/ThemeToggle";
import MobileMenu from "@components/MobileMenu";
import styles from "@components/portfolio.module.css";

// The bar at the top: logo and name on the left, the menu in the middle, and
// the resume button with the light / dark switch on the right. "Experience"
// opens a list of the company pages on hover.
export default function Navbar() {
  // The link of the page, or the part of the home page, you are on is purple.
  const active = useActiveLink();
  const pathname = usePathname();
  const linkClass = (href: string) => (active === href ? styles.navActive : "");
  // The test page has no top bar.
  if (pathname === pages.work) return null;
  return (
    <header className={styles.navbar}>
      <nav className="container flex items-center justify-between">
        <Link href={pages.home} className="flex items-center gap-12">
          <span className={styles.logo}>{profile.initials}</span>
          <span className={styles.navName}>{profile.name}</span>
        </Link>

        <div className={`${styles.navLinks} flex items-center`}>
          <Link href={pages.home} className={linkClass(pages.home)}>Home</Link>
          <ExperienceMenu />
          <Link href={pages.skills} className={linkClass(pages.skills)}>Skills</Link>
          <Link href={pages.about} className={linkClass(pages.about)}>About</Link>
          <Link href={pages.contact} className={linkClass(pages.contact)}>Contact</Link>
        </div>

        <div className="flex items-center gap-12">
          <NavResume />
          <ThemeToggle />
          <MobileMenu />
        </div>
      </nav>
    </header>
  );
}
