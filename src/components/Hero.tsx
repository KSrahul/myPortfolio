import Image from "next/image";
import Link from "next/link";
import { profile, pages } from "@constant";
import { LaunchIcon } from "@components/Icons";
import ViewResume from "@components/ViewResume";
import styles from "@components/portfolio.module.css";

// The first screen of the home page: a tag with role and years, the big
// headline, the tech stack, two buttons, and the photo (or initials).
export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.heroInner}`}>
        <div>
          <span className={`${styles.heroTag} ${styles.heroBadge}`}>{profile.role} • <strong>{profile.years}</strong></span>
          <h1 className={styles.heroTitle}>
            {profile.headline}{" "}
            <span className={styles.heroHighlight}>{profile.headlineHighlight[0]}<br />{profile.headlineHighlight[1]}</span>
          </h1>
          <p className={`${styles.heroStack} text-muted`}>{profile.stack}</p>
          <div className={`${styles.heroButtons} flex gap-12`}>
            {/* The main button gets a little launch on hover: a rocket and a
                burst of sparkles (see .btn-launch in globals.css). */}
            <Link href={pages.experience} className="btn btn-fill btn-launch">
              Explore My Work <LaunchIcon />
              <span className="sparkles" aria-hidden><i /><i /><i /><i /><i /></span>
            </Link>
            <ViewResume />
          </div>
        </div>

        <div className={styles.heroPhotoWrap}>
          {/* The photo sits inside one thin circle. */}
          <div className={styles.heroOrbit}>
            {/* Your photo in the gradient ring, or your initials until one is set. */}
            <span className={styles.heroInitials}>
              {profile.photo
                ? (
                  // The dark-background photo in dark mode, the light one in light mode.
                  // Light is the default theme, so its photo loads straight away;
                  // the dark one loads only when dark mode shows it. Both come first.
                  <>
                    <Image src={profile.photo} alt={profile.name} width={280} height={280} fetchPriority="high" className={`${styles.heroAvatar} ${styles.photoDark}`} />
                    <Image src={profile.photoLight} alt={profile.name} width={280} height={280} loading="eager" fetchPriority="high" className={`${styles.heroAvatar} ${styles.photoLight}`} />
                  </>
                )
                : profile.initials}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
