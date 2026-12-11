import MachinesPage from "@/components/pages/MachinesPage";
import { getLocalizedAlternates, routing } from "@/i18n/routing";
import { SEO } from "@/lib/seo";
import { hasLocale } from "next-intl";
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
    title: messages.machines.title,
    description: messages.machines.description,
    alternates: getLocalizedAlternates(locale, "/machines"),
    openGraph: {
      title: messages.machines.title,
      description: messages.machines.description,
      url: `${baseUrl}/${locale}/machines`,
      images: [`${baseUrl}${site.logo}`],
    },
    twitter: {
      title: messages.machines.title,
      description: messages.machines.description,
      images: [`${baseUrl}${site.logo}`],
    },
  };
}

export default function Machines() {
  return <MachinesPage />;
}
