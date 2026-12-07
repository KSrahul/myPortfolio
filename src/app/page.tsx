import Hero from "@components/Hero";
import Journey from "@components/Journey";
import CtaBanner from "@components/CtaBanner";
import styles from "@components/portfolio.module.css";

// Home: the hero, then the companies (each links to its own page).
export default function Home() {
  return (
    <>
      <div className={styles.aurora} aria-hidden><span /></div>
      <Hero />
      <Journey />
      <CtaBanner />
    </>
  );
}
