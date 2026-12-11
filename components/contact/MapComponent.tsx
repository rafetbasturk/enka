import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { SEO } from "@/lib/seo";
import { MapPin } from "lucide-react";
import { useTranslations } from "next-intl";

const directions = new URL("https://www.google.com/maps/dir/");
directions.searchParams.set("api", "1");
directions.searchParams.set("destination", `${SEO.site.geo.lat},${SEO.site.geo.lng}`);

export default function MapComponent() {
  const t = useTranslations("contact");

  return (
    <Card
      role="region"
      aria-labelledby="contact-location-heading"
      className="gap-4 border-(--home-line) bg-(--home-panel) py-4 text-(--home-ink) shadow-none sm:py-5"
    >
      <CardHeader className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5">
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <h2 id="contact-location-heading" className="text-xl font-semibold tracking-tight sm:text-2xl">
            {t("location.heading")}
          </h2>
          <address className="text-sm leading-relaxed text-muted-foreground not-italic">
            {t("address")}
          </address>
        </div>
        <Button asChild variant="outline" className="h-11">
          <a href={directions.href} target="_blank" rel="noopener noreferrer">
            <MapPin aria-hidden="true" data-icon="inline-start" />
            {t("location.directions")}
          </a>
        </Button>
      </CardHeader>
      <CardContent className="px-4 sm:px-5">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12194.729127793807!2d28.914927048998635!3d40.171627143676155!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14ca114da659c871%3A0xd2000faec3b4adfc!2sEn-Ka%20Makine%20Kal%C4%B1p!5e0!3m2!1str!2str!4v1769844160372!5m2!1str!2str"
          title={t("location.mapTitle")}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-52 w-full rounded-lg border border-(--home-line) sm:h-64"
        />
      </CardContent>
    </Card>
  );
}
