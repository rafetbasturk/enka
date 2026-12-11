import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Mail, MapPin, Phone, Printer } from "lucide-react";
import { useTranslations } from "next-intl";

export default function ContactDetails() {
  const t = useTranslations("contact");
  const details = [
    { label: t("details.phone"), value: t("tel"), href: t("href"), icon: Phone },
    { label: t("details.mail"), value: t("email"), href: `mailto:${t("email")}`, icon: Mail },
    { label: t("details.address"), value: t("address"), icon: MapPin },
    { label: t("details.fax"), value: t("fax"), icon: Printer },
  ];

  return (
    <Card
      role="region"
      aria-labelledby="contact-details-heading"
      className="h-full gap-3 border-(--home-line) bg-(--home-panel) py-4 text-(--home-ink) shadow-none sm:py-6"
    >
      <CardHeader className="px-4 sm:px-6">
        <h2 id="contact-details-heading" className="text-xl font-semibold tracking-tight sm:text-2xl">
          {t("details.heading")}
        </h2>
      </CardHeader>
      <CardContent className="px-4 sm:px-6">
        <dl className="divide-y divide-(--home-line) border-t border-(--home-line)">
          {details.map(({ label, value, href, icon: Icon }) => (
            <div key={label} className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1 py-4 last:pb-0">
              <Icon aria-hidden="true" className="row-span-2 mt-0.5 size-5 text-(--home-action)" />
              <dt className="text-sm font-medium">{label}</dt>
              <dd className="col-start-2 text-sm leading-relaxed text-muted-foreground">
                {href ? (
                  <a
                    href={href}
                    className="rounded-sm text-(--home-ink) underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    {value}
                  </a>
                ) : value}
              </dd>
            </div>
          ))}
        </dl>
      </CardContent>
    </Card>
  );
}
