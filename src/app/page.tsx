import Hero from "@components/Hero";
import Journey from "@components/Journey";
import CtaBanner from "@components/CtaBanner";
import { profile, contact, siteUrl, experience, skills } from "@constant";
import styles from "@components/portfolio.module.css";

// Home: the hero, then the companies (each links to its own page).
export default function Home() {
  return (
    <>
      {/* Tells Google who this site is about (name, job, company, skills), so
          a search for your name can show it as a person result. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
      <div className={styles.aurora} aria-hidden><span /></div>
      <Hero />
      <Journey />
      <CtaBanner />
    </>
  );
}

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  url: siteUrl,
  image: `${siteUrl}${profile.photoLight}`,
  email: `mailto:${contact.email}`,
  worksFor: { "@type": "Organization", name: experience[0].company },
  address: { "@type": "PostalAddress", addressLocality: "Gurgaon", addressCountry: "IN" },
  sameAs: [contact.linkedin],
  knowsAbout: skills.flatMap((group) => group.items),
};
