import {defineRouting} from 'next-intl/routing';
import {createNavigation} from 'next-intl/navigation';

export const routing = defineRouting({
  // A list of all locales that are supported
  locales: ['en', 'tr'],
 
  // Used when no locale matches
  defaultLocale: 'en'
});
 
// Lightweight wrappers around Next.js' navigation APIs
// that will consider the routing configuration
export const {Link, redirect, usePathname, useRouter, getPathname} =
  createNavigation(routing);

export function getLocalizedAlternates(
  locale: (typeof routing.locales)[number],
  href: string,
) {
  return {
    canonical: getPathname({ locale, href }),
    languages: Object.fromEntries(
      routing.locales.map((language) => [language, getPathname({ locale: language, href })]),
    ),
  };
}
