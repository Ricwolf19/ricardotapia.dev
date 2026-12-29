import { describe, it, expect } from "vitest";
import { routing } from "@/i18n/routing";
import { localizePath, pathnames } from "@/i18n/pathnames";

/**
 * The root redirect is the only place a visitor's language is chosen for them.
 * `localeDetection` gates both the NEXT_LOCALE cookie and Accept-Language in
 * next-intl, so with it off every English browser landed on Spanish.
 */
describe("locale routing", () => {
  it("detects the visitor's language from cookie and browser preference", () => {
    expect(routing.localeDetection).toBe(true);
  });

  it("keeps Spanish as the fallback and every URL locale-prefixed", () => {
    expect(routing.defaultLocale).toBe("es");
    expect(routing.localePrefix).toBe("always");
  });

  it("leaves hreflang to the pages, so no HTTP header contradicts them", () => {
    expect(routing.alternateLinks).toBe(false);
  });
});

describe("localizePath", () => {
  const cases = [
    ["es", "", ""],
    ["es", "/", ""],
    ["es", "/projects", "/proyectos"],
    ["en", "/projects", "/projects"],
    ["es", "/projects/metri-info", "/proyectos/metri-info"],
    ["es", "/certifications", "/certificaciones"],
    ["es", "/stack", "/stack"],
    ["es", "/opengraph-image", "/opengraph-image"],
  ] as const;

  it.each(cases)("%s + '%s' -> '%s'", (locale, path, expected) => {
    expect(localizePath(locale, path)).toBe(expected);
  });

  it("gives every localized route a distinct Spanish path", () => {
    const es = Object.values(pathnames).map((p) => (typeof p === "string" ? p : p.es));
    expect(new Set(es).size).toBe(es.length);
  });
});
