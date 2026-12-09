"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname, useRouter } from "@/i18n/routing";
import { startTransition } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({ className }: { className?: string }) {
  const t = useTranslations("navbar");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const handleLanguageChange = (newLocale: string) => {
    startTransition(() => {
      router.replace(pathname, { locale: newLocale });
    });
  };

  return (
    <div className={cn("relative", className)}>
      <span className="sr-only">Language selector</span>
      <div className="sr-only">
        <Link href={pathname} locale="tr">
          Türkçe
        </Link>
        <Link href={pathname} locale="en">
          English
        </Link>
      </div>
      <Select value={locale} onValueChange={handleLanguageChange}>
        <SelectTrigger
          className="w-32 bg-background/50 backdrop-blur-sm border-input hover:bg-accent hover:text-accent-foreground transition-colors"
          aria-label="Select language"
        >
          <SelectValue placeholder={t("language")} />
        </SelectTrigger>
        <SelectContent align="end">
          <SelectItem value="en">
            <div className="flex items-center gap-2">
              <span className="text-lg leading-none">🇺🇸</span>
              <span className="font-medium">{t("languageSwitcher.en")}</span>
            </div>
          </SelectItem>
          <SelectItem value="tr">
            <div className="flex items-center gap-2">
              <span className="text-lg leading-none">🇹🇷</span>
              <span className="font-medium">{t("languageSwitcher.tr")}</span>
            </div>
          </SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
