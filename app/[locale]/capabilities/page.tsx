import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import CapabilitiesContent from "@/components/capabilities/CapabilitiesContent";
import styles from "@/components/marketing.module.css";
import { getLocalizedAlternates, routing } from "@/i18n/routing";
import { SEO } from "@/lib/seo";

const href = "/capabilities";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const t = await getTranslations({ locale });
  const title = t("services.title");
  const description = t("capabilities.description");
  const alternates = getLocalizedAlternates(locale, href);
  const images = [SEO.site.logo];

  return {
    title,
    description,
    alternates,
    openGraph: { title, description, url: alternates.canonical, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default function Capabilities() {
  return (
    <div className={styles.page}>
      <CapabilitiesContent />
    </div>
  );
}
