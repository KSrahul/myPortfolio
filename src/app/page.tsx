import Hero from "@components/Hero";
import Journey from "@components/Journey";
import Skills from "@components/Skills";
import About from "@components/About";
import Contact from "@components/Contact";
import Sky from "@components/Sky";
import { profile, contact, siteUrl, experience, skills } from "@constant";
import styles from "@components/portfolio.module.css";

// Home: the whole portfolio on one page: the hero, the companies (each links
// to its own page), skills, about and contact. The top menu scrolls to each.
export default function Home() {
  return (
    <>
      {/* Tells Google who this site is about (name, job, company, skills), so
          a search for your name can show it as a person result. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
      {/* The night sky behind the home page, in dark mode only. */}
      <Sky />
      <div className={styles.aurora} aria-hidden><span /></div>
      {/* A faint dot pattern in the empty space on the left and right. */}
      <div className={styles.sideDots} aria-hidden />
      <Hero />
      <Journey divided />
      <Skills />
      <About />
      <Contact />
      <footer className="footer text-muted">
        <div className="container flex items-center justify-between gap-12">
          <span>© {profile.name}</span>
          <span className="flex gap-12">
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href={`mailto:${contact.email}`}>Email</a>
            <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">Resume</a>
          </span>
        </div>
      </footer>
    </>
  );
}

// Three linked parts: the website, this page as your profile page, and you.
// Google and AI tools read them to know the site is about you and who you are.
const person = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": `${siteUrl}/#website`, url: siteUrl, name: profile.name, inLanguage: "en" },
    { "@type": "ProfilePage", "@id": `${siteUrl}/#profile`, url: siteUrl, name: `${profile.name} | ${profile.role}`, isPartOf: { "@id": `${siteUrl}/#website` }, mainEntity: { "@id": `${siteUrl}/#person` } },
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: profile.name,
      jobTitle: profile.role,
      description: profile.about[0],
      url: siteUrl,
      image: `${siteUrl}${profile.photoLight}`,
      email: `mailto:${contact.email}`,
      worksFor: { "@type": "Organization", name: experience[0].company, url: experience[0].link.url },
      alumniOf: { "@type": "CollegeOrUniversity", name: "Swami Vivekanand Subharti University" },
      address: { "@type": "PostalAddress", addressLocality: "Gurgaon", addressCountry: "IN" },
      sameAs: [contact.linkedin],
      knowsAbout: skills.flatMap((group) => group.items),
    },
  ],
};
