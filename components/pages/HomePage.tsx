import HomeHero from "../home/HomeHero";
import HomeProjectProcess from "../home/HomeProjectProcess";
import { FAQSection } from "../faq/FAQSection";
import styles from "../marketing.module.css";

export default function HomePage() {
  return (
    <>
      <div className={`${styles.page} ${styles.homePage}`}>
        <HomeHero />
        <HomeProjectProcess />
      </div>
      <FAQSection />
    </>
  );
}
