import { createRequire } from "node:module";
import { describe, it, expect } from "vitest";
import { legacyRedirects } from "@/lib/redirects";
import { STATIC_PATHS } from "@/app/sitemap";
import { localePath } from "@/lib/seo";

// The matcher Next itself compiles `redirects()` sources with (untyped, hence require).
const { pathToRegexp } = createRequire(import.meta.url)("next/dist/compiled/path-to-regexp") as {
  pathToRegexp: (path: string, keys: unknown[], options: object) => RegExp;
};
const matcher = (source: string): RegExp =>
  pathToRegexp(source, [], { strict: true, sensitive: false, delimiter: "/" });
const matchesAny = (path: string): boolean =>
  legacyRedirects.some((r) => matcher(r.source).test(path));

const LOCALES = ["es", "en"] as const;
/** Every public page URL path: static routes plus a sample case study, per locale. */
const livePaths = LOCALES.flatMap((locale) =>
  [...STATIC_PATHS, "/projects/metri-info"].map((path) => localePath(locale, path)),
);

describe("legacy redirects", () => {
  const cases = [
    ["/es/projects", "/es/proyectos"],
    ["/es/experience", "/es/experiencia"],
    ["/es/certifications", "/es/certificaciones"],
    ["/es/work/:path*", "/es/proyectos/:path*"],
    ["/en/certificaciones", "/en/certifications"],
    ["/en/about", "/en/experience"],
    ["/work/:path*", "/es/proyectos/:path*"],
    ["/about", "/es/experiencia"],
  ] as const;

  it.each(cases)("%s -> %s", (source, destination) => {
    expect(legacyRedirects).toContainEqual({ source, destination, permanent: true });
  });

  it("is permanent (308) everywhere: a 307 would keep Google on the old URL", () => {
    for (const r of legacyRedirects) expect(r.permanent).toBe(true);
  });

  it("moves an old Spanish case-study URL to its Spanish path", () => {
    expect(matchesAny("/es/projects/metri-info")).toBe(true);
  });

  it("never chains: no destination is matched by another source", () => {
    for (const r of legacyRedirects) {
      const concrete = r.destination.replace(/\/:path\*$/, "/x").replace(":slug", "x");
      expect(matchesAny(concrete)).toBe(false);
    }
  });

  it("lands every destination on a live page", () => {
    for (const r of legacyRedirects) {
      const concrete = r.destination.replace(/\/:path\*$/, "").replace("/:slug", "/metri-info");
      expect(livePaths).toContain(concrete);
    }
  });

  it("never redirects a live page away", () => {
    for (const path of livePaths) expect(matchesAny(path)).toBe(false);
  });

  it("never redirects an Open Graph or Twitter card, which keep their internal path", () => {
    for (const locale of LOCALES) {
      for (const image of ["opengraph-image", "twitter-image"]) {
        expect(matchesAny(`/${locale}/projects/${image}`)).toBe(false);
        expect(matchesAny(`/${locale}/projects/${image}/card`)).toBe(false);
        expect(matchesAny(`/${locale}/projects/metri-info/${image}/card`)).toBe(false);
        expect(matchesAny(`/${locale}/experience/${image}/card`)).toBe(false);
      }
    }
  });
});
