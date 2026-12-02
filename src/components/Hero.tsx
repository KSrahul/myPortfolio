import Image from "next/image";
import Link from "next/link";
import { profile, pages } from "@constant";
import { ArrowIcon, DownloadIcon } from "@components/Icons";
import styles from "@components/portfolio.module.css";

// The first screen of the home page: a tag with role and years, the big
// headline, the tech stack, two buttons, and the photo (or initials).
export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.heroInner}`}>
        <div>
          <span className={styles.heroTag}>{profile.role} • {profile.years}</span>
          <h1 className={styles.heroTitle}>
            {profile.headline}
            <br />
            <span className={styles.heroHighlight}>{profile.headlineHighlight}</span>
          </h1>
          <p className={`${styles.heroStack} text-muted`}>{profile.stack}</p>
          <div className={`${styles.heroButtons} flex gap-12`}>
            <Link href={pages.experience} className="btn btn-fill">Explore My Work <ArrowIcon /></Link>
            <a href={profile.resumeUrl} download className="btn btn-outline">Download Resume <DownloadIcon /></a>
          </div>
        </div>

        <div className={styles.heroPhotoWrap}>
          {/* Your photo in the glowing circle, or your initials until one is set. */}
          <span className={styles.heroInitials}>
            {profile.photo
              ? (
                // The dark-background photo in dark mode, the light one in light mode.
                <>
                  <Image src={profile.photo} alt={profile.name} width={280} height={280} priority className={`${styles.heroAvatar} ${styles.photoDark}`} />
                  <Image src={profile.photoLight} alt={profile.name} width={280} height={280} className={`${styles.heroAvatar} ${styles.photoLight}`} />
                </>
              )
              : profile.initials}
          </span>
        </div>
      </div>
    </section>
  );
}
