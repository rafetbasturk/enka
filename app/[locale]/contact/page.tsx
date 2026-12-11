import ContactForm from "@/components/contact/ContactForm";
import ContactDetails from "@/components/contact/ContactDetails";
import MapComponent from "@/components/contact/MapComponent";
import { Button } from "@/components/ui/button";
import styles from "@/components/marketing.module.css";
import { getLocalizedAlternates, routing } from "@/i18n/routing";
import { SEO } from "@/lib/seo";
import { Mail, Phone } from "lucide-react";
import { hasLocale, useTranslations } from "next-intl";
import { notFound } from "next/navigation";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  const messages = (await import(`@/messages/${locale}.json`)).default;
  const { site } = SEO;
  const baseUrl = site.baseUrl;

  return {
    title: messages.contact.title,
    description: messages.contact.description,
    alternates: getLocalizedAlternates(locale, "/contact"),
    openGraph: {
      title: messages.contact.title,
      description: messages.contact.description,
      url: `${baseUrl}/${locale}/contact`,
      images: [`${baseUrl}${site.logo}`],
    },
    twitter: {
      title: messages.contact.title,
      description: messages.contact.description,
      images: [`${baseUrl}${site.logo}`],
    },
  };
}

export default function Contact() {
  const t = useTranslations("contact");

  return (
    <div className={`${styles.page} h-full`}>
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 sm:gap-8 sm:px-6 sm:py-12 lg:px-10 lg:py-14">
        <header>
          <h1 className="text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
            {t("heading")}
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {t("intro")}
          </p>
          <div className="mt-4 flex flex-wrap gap-2 lg:hidden">
            <Button asChild variant="outline" className="h-11">
              <a href={t("href")}>
                <Phone aria-hidden="true" data-icon="inline-start" />
                {t("call")}
              </a>
            </Button>
            <Button asChild variant="outline" className="h-11">
              <a href={`mailto:${t("email")}`}>
                <Mail aria-hidden="true" data-icon="inline-start" />
                {t("details.mail")}
              </a>
            </Button>
          </div>
        </header>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3.5fr)]">
          <div className="lg:col-start-2 lg:row-start-1">
            <ContactForm />
          </div>
          <div className="lg:col-start-1 lg:row-start-1">
            <ContactDetails />
          </div>
        </div>

        <MapComponent />
      </div>
    </div>
  );
}
