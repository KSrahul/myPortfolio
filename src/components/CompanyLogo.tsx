import Image from "next/image";
import styles from "@components/portfolio.module.css";

// A company's logo picture in a small rounded box. "large" is the bigger size
// used at the top of a company page.
export default function CompanyLogo({ src, name, large = false }: { src: string; name: string; large?: boolean }) {
  const size = large ? 56 : 40;
  return <Image src={src} alt={`${name} logo`} width={size} height={size} className={`${styles.logoImage} ${large ? styles.logoLarge : ""}`} />;
}
