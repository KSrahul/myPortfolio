import Hero from "@components/Hero";
import Journey from "@components/Journey";
import CtaBanner from "@components/CtaBanner";

// Home: the hero, then the companies (each links to its own page).
export default function Home() {
  return (
    <>
      <Hero />
      <Journey />
      <CtaBanner />
    </>
  );
}
