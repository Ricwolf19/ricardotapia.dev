import type { Localized } from "@/types";

/**
 * Text in the page's language. Takes the route's raw `locale` string; anything
 * that is not English reads the Spanish, the site's default locale.
 */
export const localize = (text: Localized, locale: string): string =>
  locale === "en" ? text.en : text.es;

/** Text that reads the same in both languages: product names, "npm", "CFDI 4.0". */
export const same = (text: string): Localized => ({ es: text, en: text });
