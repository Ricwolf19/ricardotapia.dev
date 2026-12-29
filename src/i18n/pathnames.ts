import { sections, type SiteSection } from "@/data/sections";

/** `{ "/projects": { es: "/proyectos", … }, … }` with its literals, which `fromEntries` loses. */
type SectionPathnames = { [S in SiteSection as S["href"]]: S["path"] };

/**
 * Public URL of every route, per locale. The folders under `app/[locale]` are the
 * internal (English) names; Spanish visitors and crawlers get Spanish paths. The
 * sections come from data/sections.ts; only the home and the case study are here.
 * Plain data on purpose: next-intl's routing (links, middleware), `lib/seo.ts`
 * (canonical, hreflang, sitemap, JSON-LD) and `lib/redirects.ts` all read this one
 * table, so the URL a page is served at and the URL it declares cannot drift.
 * Renaming a path means adding the old one to `legacyRedirects`.
 */
export const pathnames = {
  "/": "/",
  "/projects/[slug]": { es: "/proyectos/[slug]", en: "/projects/[slug]" },
  ...(Object.fromEntries(sections.map((s) => [s.href, s.path])) as SectionPathnames),
} as const satisfies Record<string, string | { es: string; en: string }>;

/** A route without dynamic segments: the only kind a plain string `href` can name. */
export type StaticPathname = Exclude<keyof typeof pathnames, `${string}[${string}`>;

const templates = Object.entries(pathnames).map(([internal, localized]) => ({
  pattern: new RegExp(`^${internal.replace(/\[[^\]]+\]/g, "([^/]+)")}$`),
  localized,
}));

/**
 * Public path for an internal one, without the locale prefix:
 * ("es", "/projects/metri-info") → "/proyectos/metri-info". The home stays "" and
 * paths outside the table (file-convention routes such as "/opengraph-image")
 * pass through unchanged.
 */
export const localizePath = (locale: string, path: string): string => {
  for (const { pattern, localized } of templates) {
    const match = path.match(pattern);
    if (!match) continue;
    const template = typeof localized === "string" ? localized : localized[locale as "es" | "en"];
    const params = match.slice(1);
    const resolved = template.replace(/\[[^\]]+\]/g, () => params.shift() ?? "");
    return resolved === "/" ? "" : resolved;
  }
  return path;
};
