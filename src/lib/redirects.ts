/**
 * Permanent (308) redirects for routes that were renamed. Kept as a plain array
 * so `next.config.ts` and `redirects.test.ts` read the same source without
 * loading the Next config (which pulls in the next-intl plugin under Vitest).
 * Every destination is today's public path (src/i18n/pathnames.ts) so no
 * redirect chains through another.
 */
export interface LegacyRedirect {
  source: string;
  destination: string;
  permanent: true;
}

/**
 * One path segment that is not a file-convention image route. The OG/Twitter
 * cards stay under the internal (English) path, e.g.
 * /es/projects/opengraph-image/card, and must never be redirected.
 */
const PAGE_SEGMENT = "((?!opengraph-image|twitter-image)[^/]+)";

const permanent = (source: string, destination: string): LegacyRedirect => ({
  source,
  destination,
  permanent: true,
});

export const legacyRedirects: LegacyRedirect[] = [
  // Spanish pages moved from the English paths they shared with /en to Spanish
  // ones; the old URLs were indexed.
  permanent("/es/projects", "/es/proyectos"),
  permanent(`/es/projects/:slug${PAGE_SEGMENT}`, "/es/proyectos/:slug"),
  permanent("/es/experience", "/es/experiencia"),
  permanent("/es/now", "/es/ahora"),
  permanent("/es/certifications", "/es/certificaciones"),
  permanent("/es/contact", "/es/contacto"),
  // Older renames. `:path*` also matches the bare index.
  permanent("/es/work/:path*", "/es/proyectos/:path*"),
  permanent("/en/work/:path*", "/en/projects/:path*"),
  permanent("/en/certificaciones", "/en/certifications"),
  permanent("/es/about", "/es/experiencia"),
  permanent("/en/about", "/en/experience"),
  // Unprefixed legacy URLs land on the default locale in one hop instead of
  // bouncing through next-intl's 307 first.
  permanent("/work/:path*", "/es/proyectos/:path*"),
  permanent("/certificaciones", "/es/certificaciones"),
  permanent("/about", "/es/experiencia"),
];
