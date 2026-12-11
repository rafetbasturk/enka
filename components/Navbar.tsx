"use client";

import { Link, usePathname } from "@/i18n/routing";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import Logo from "./Logo";
import { cn } from "@/lib/utils";
import { Menu } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { useState, useSyncExternalStore } from "react";
import { useLinks } from "@/hooks/useLinks";

const subscribeToHydration = () => () => {};

const Navbar = () => {
  const t = useTranslations("navbar");
  const links = useLinks();
  const desktopLinks = links.filter(
    ({ href }) => href !== "/" && href !== "/contact",
  );
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  // Radix renders hidden selects on the server that Chrome autofill can mutate.
  const hydrated = useSyncExternalStore(
    subscribeToHydration,
    () => true,
    () => false,
  );

  return (
    <nav
      aria-label="Primary"
      className="sticky top-0 z-50 flex h-15 items-center gap-2 border-b border-border bg-background/95 px-4 backdrop-blur-md sm:gap-3 sm:px-6 lg:gap-6 lg:px-8"
      itemScope
      itemType="https://schema.org/SiteNavigationElement"
    >
      <Logo
        isCurrent={pathname === "/"}
        className="shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring [&_img]:max-w-[7.5rem]"
      />

      {/* Desktop Navigation */}
      <ul className="hidden items-center gap-1 lg:flex xl:gap-2">
        {desktopLinks.map((link) => {
          const isActive = pathname === link.href;
          return (
            <li key={link.href}>
              <Link
                itemProp="url"
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "inline-flex h-9 w-34 items-center justify-center rounded-md px-3 text-sm font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "hover:bg-muted hover:text-primary",
                )}
              >
                <span itemProp="name">{link.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="ml-auto flex shrink-0 items-center gap-3">
        <div className="hidden h-8 w-30 items-center gap-2 lg:flex">
          {hydrated && (
            <>
              <LanguageSwitcher />
              <ThemeSwitcher />
            </>
          )}
        </div>
        <Button asChild className="w-23 font-semibold dark:text-background">
          <Link
            itemProp="url"
            href="/contact"
            aria-current={pathname === "/contact" ? "page" : undefined}
          >
            <span itemProp="name">{t("contact")}</span>
          </Link>
        </Button>
      </div>

      {/* Mobile Navigation */}
      <div className="lg:hidden">
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              aria-label="Open main menu"
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
            >
              <Menu />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent
            id="mobile-menu"
            aria-label="Main navigation"
            side="right"
            className="w-[300px] overflow-y-auto p-4 sm:w-[400px]"
          >
            <VisuallyHidden>
              <SheetTitle>Mobile navigation</SheetTitle>
              <SheetDescription>Navigation links and settings</SheetDescription>
            </VisuallyHidden>

            <div className="mt-8 flex grow flex-col justify-between gap-8">
              <div className="flex flex-col gap-4">
                {links.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      aria-current={isActive ? "page" : undefined}
                      onClick={() => setIsOpen(false)}
                      className={cn(
                        "text-lg font-medium transition-colors p-2 rounded-md hover:bg-muted",
                        isActive
                          ? "text-primary bg-muted/50"
                          : "text-foreground",
                      )}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </div>

              <div className="flex flex-col gap-2">
                <LanguageSwitcher fullWidth />
                <ThemeSwitcher fullWidth />
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
};

export default Navbar;
