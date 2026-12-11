"use client";

import Image from "next/image";
import { Link } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import logo from "@/public/Logo.png";
import { useLocale, useTranslations } from "next-intl";

interface LogoProps {
  className?: string;
  width?: number;
  height?: number;
  priority?: boolean;
  itemProp?: string;
  isCurrent?: boolean;
}

export default function Logo({
  className,
  width = 120,
  height = 40,
  priority = false,
  itemProp,
  isCurrent,
}: LogoProps) {
  const locale = useLocale();
  const t = useTranslations("navbar");

  return (
    <Link
      href="/"
      locale={locale}
      itemProp={itemProp}
      aria-label={`En-Ka Makine Kalıp · ${t("home")}`}
      aria-current={isCurrent ? "page" : undefined}
      className={cn(
        "block relative hover:opacity-80 transition-opacity",
        className,
      )}
    >
      <Image
        src={logo}
        alt="En-Ka Makine Kalıp - CNC Freze ve Torna İmalatı"
        width={width}
        height={height}
        priority={priority}
        placeholder="blur"
        className="object-contain"
        style={{ width: "auto", height: "auto" }}
      />
    </Link>
  );
}
