"use client";

import { useLocale, useTranslations } from "next-intl";
import { startTransition } from "react";
import { usePathname, useRouter } from "@/i18n/routing";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const languages = [
  { locale: "en", flag: "🇺🇸" },
  { locale: "tr", flag: "🇹🇷" },
] as const;

export function LanguageSwitcher({ fullWidth = false }: { fullWidth?: boolean }) {
  const t = useTranslations("navbar");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const selected =
    languages.find((language) => language.locale === locale) ?? languages[0];
  const label = `${t("language")} · ${t(`languageSwitcher.${selected.locale}`)}`;

  return (
    <Select
      value={selected.locale}
      onValueChange={(locale) => {
        startTransition(() => {
          router.replace(pathname, { locale });
        });
      }}
    >
      <SelectTrigger
        size="sm"
        className={fullWidth ? "min-h-11 w-full" : "w-14 gap-1 rounded-full px-2"}
        aria-label={label}
        title={label}
      >
        <SelectValue>
          <span aria-hidden="true" className="text-base leading-none">
            {selected.flag}
          </span>
          {fullWidth && <span>{label}</span>}
        </SelectValue>
      </SelectTrigger>
      <SelectContent position="popper" align="start" collisionPadding={8}>
        <SelectGroup>
          {languages.map(({ locale, flag }) => {
            const label = t(`languageSwitcher.${locale}`);
            return (
              <SelectItem key={locale} value={locale} textValue={label}>
                <span aria-hidden="true" className="text-base leading-none">{flag}</span>
                {label}
              </SelectItem>
            );
          })}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
