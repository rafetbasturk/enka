"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const themes = [
  { value: "system", icon: Monitor },
  { value: "light", icon: Sun },
  { value: "dark", icon: Moon },
] as const;

const subscribeToHydration = () => () => {};

export function ThemeSwitcher({ fullWidth = false }: { fullWidth?: boolean }) {
  const t = useTranslations("navbar");
  const { theme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    subscribeToHydration,
    () => true,
    () => false,
  );

  const selectedTheme = mounted ? theme : "system";
  const selected =
    themes.find(({ value }) => value === selectedTheme) ?? themes[0];
  const SelectedIcon = selected.icon;
  const label = `${t("theme")} · ${t(`themeSwitcher.${selected.value}`)}`;

  return (
    <Select value={selected.value} onValueChange={setTheme} disabled={!mounted}>
      <SelectTrigger
        size="sm"
        className={fullWidth ? "min-h-11 w-full" : "w-14 gap-1 rounded-full px-2"}
        aria-label={label}
        title={label}
      >
        <SelectValue>
          <SelectedIcon aria-hidden="true" />
          {fullWidth && <span>{label}</span>}
        </SelectValue>
      </SelectTrigger>
      <SelectContent position="popper" align="start" collisionPadding={8}>
        <SelectGroup>
          {themes.map(({ value, icon: Icon }) => (
            <SelectItem key={value} value={value}>
              <Icon aria-hidden="true" />
              {t(`themeSwitcher.${value}`)}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
