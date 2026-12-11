import Image from "next/image";
import { useTranslations } from "next-intl";
import styles from "../marketing.module.css";

export default function HomeHero() {
  const t = useTranslations("home.hero");

  return (
    <section aria-labelledby="home-heading" className={`${styles.hero} relative isolate grid items-end overflow-hidden bg-[#182128] text-white`}>
      <Image
        src="/images/home/precision-machining-hero.webp"
        alt=""
        fill
        preload
        sizes="(width < 40rem) clamp(69.625rem, 170.4svh, 90rem), (width < 960px) 960px, (min-width: 1500px) 1500px, 100vw"
        className="-z-20 object-cover object-[66%_55%]"
      />
      <div className={`${styles.homeHeroShade} pointer-events-none absolute inset-0 -z-10`} aria-hidden="true" />
      <div className={`${styles.container} w-full py-[clamp(1.25rem,5vw,3.125rem)] lg:px-[clamp(2.5rem,5vw,3.125rem)]`}>
        <div className="max-w-[34rem] space-y-3.5">
          <h1 id="home-heading" className="max-w-[14ch] text-[clamp(2rem,5.4vw,4rem)] leading-[1.04] font-semibold tracking-[-0.045em] text-balance">
            {t("headline")}
          </h1>
          <p className="max-w-[46ch] text-sm leading-relaxed text-[#e1ebf4]">{t("description")}</p>
        </div>
      </div>
    </section>
  );
}
