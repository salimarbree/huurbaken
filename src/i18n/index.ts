import { defaultLocale, isLocale, locales, type Locale } from "./config";
import { nl, type Dictionary } from "./nl";
import { en } from "./en";

const dictionaries: Record<Locale, Dictionary> = { nl, en };

export function getDictionary(locale: string): Dictionary {
  return isLocale(locale) ? dictionaries[locale] : dictionaries[defaultLocale];
}

export function localizedPath(locale: string, path = "/"): string {
  const clean = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return `/${isLocale(locale) ? locale : defaultLocale}${clean}`;
}

export type { Dictionary };
export { locales, defaultLocale, isLocale };
