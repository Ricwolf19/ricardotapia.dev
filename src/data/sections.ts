/**
 * The site's sections, one entry each, in navigation order. The sidebar and
 * mobile menu (data/nav.ts), the public URLs (i18n/pathnames.ts), the sitemap and
 * the OG cards all derive from this table. Adding a section is one entry here,
 * its folder under app/[locale] and its messages (`nav.<key>` included);
 * sections.test.ts and the types point at whatever is missing.
 *
 * `href` is the internal route, `path` the public URL per locale. `as const`
 * keeps the literals next-intl's typed links need.
 */
export const sections = [
  {
    key: "projects",
    group: "primary",
    href: "/projects",
    path: { es: "/proyectos", en: "/projects" },
  },
  {
    key: "experience",
    group: "primary",
    href: "/experience",
    path: { es: "/experiencia", en: "/experience" },
  },
  { key: "stack", group: "primary", href: "/stack", path: { es: "/stack", en: "/stack" } },
  {
    key: "certifications",
    group: "primary",
    href: "/certifications",
    path: { es: "/certificaciones", en: "/certifications" },
  },
  { key: "now", group: "secondary", href: "/now", path: { es: "/ahora", en: "/now" } },
  {
    key: "contact",
    group: "secondary",
    href: "/contact",
    path: { es: "/contacto", en: "/contact" },
  },
] as const satisfies readonly {
  key: string;
  group: "primary" | "secondary";
  href: `/${string}`;
  path: { es: `/${string}`; en: `/${string}` };
}[];

export type SiteSection = (typeof sections)[number];
