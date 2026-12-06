import Image from "next/image";
import { ArrowIcon, LinkedInIcon, MailIcon, PhoneIcon } from "@components/Icons";
import { contact, profile } from "@constant";
import styles from "@components/portfolio.module.css";
// Your photo and name, then email, phone and LinkedIn as rows you can click.
// Used in the "Get in Touch" popup. The Contact page uses the two parts on
// their own (ContactProfile and ContactWays below), in two columns.
export default function ContactDetails() {
  return (
    <>
      <ContactProfile />
      <ContactWays />
    </>
  );
}

// Your photo, name, role and the green "Open to opportunities" note.
export function ContactProfile() {
  return (
    <div className={styles.contactProfile}>
      {/* The dark-background photo in dark mode, the light one in light mode.
          Light is the default theme, so its photo loads straight away. */}
      <Image src={profile.photo} alt={profile.name} width={60} height={60} fetchPriority="high" className={`${styles.contactPhoto} ${styles.photoDark}`} />
      <Image src={profile.photoLight} alt={profile.name} width={60} height={60} loading="eager" fetchPriority="high" className={`${styles.contactPhoto} ${styles.photoLight}`} />
      <div>
        <strong>{profile.name}</strong>
        <span className="text-muted">{profile.role} • {profile.years}</span>
        <span className={styles.availability}>Open to opportunities</span>
      </div>
    </div>
  );
}

// Email, phone and LinkedIn, each a row you can click.
export function ContactWays() {
  return (
    <ul className={styles.contactList}>
      {ways.map((way) => (
        <li key={way.label}>
          <a href={way.href} {...(way.newTab && { target: "_blank", rel: "noopener noreferrer" })} className={styles.contactRow}>
            <span className={styles.contactIcon}>{way.icon}</span>
            <span className={styles.contactText}>
              <span className="text-muted">{way.label}</span>
              <strong>{way.value}</strong>
            </span>
            <span className={styles.contactArrow}><ArrowIcon /></span>
          </a>
        </li>
      ))}
    </ul>
  );
}

const ways = [
  { label: "Email", value: contact.email, href: `mailto:${contact.email}`, icon: <MailIcon />, newTab: false },
  { label: "Phone", value: contact.phone, href: `tel:${contact.phone.replace(/[^+\d]/g, "")}`, icon: <PhoneIcon />, newTab: false },
  { label: "LinkedIn", value: contact.linkedin.replace("https://www.", ""), href: contact.linkedin, icon: <LinkedInIcon />, newTab: true },
];
