import { describe, it, expect } from "vitest";
import sitemap, { STATIC_PATHS } from "@/app/sitemap";
import { hreflangMap, localeUrl } from "@/lib/seo";
import { legacyRedirects } from "@/lib/redirects";
import { CONTENT_UPDATED_ON, siteConfig } from "@/data/site";
import { projects, projectSlugs } from "@/data/projects";

const entries = sitemap();
const urls = entries.map((e) => e.url);

describe("sitemap", () => {
  it("lists every locale of every page", () => {
    // Arrange: every static path + one case study per slug, per locale.
    const expected = (STATIC_PATHS.length + projectSlugs.length) * 2;

    // Assert
    expect(entries).toHaveLength(expected);
  });

  it("has no duplicate URLs", () => {
    expect(new Set(urls).size).toBe(urls.length);
  });

  it("points every URL at the canonical apex host", () => {
    for (const url of urls) expect(url.startsWith(`${siteConfig.url}/`)).toBe(true);
  });

  /**
   * The invariant that matters: Google cross-checks the sitemap's hreflang against
   * the tags on the page, and drops the whole language cluster when they disagree.
   * Both sides come from `hreflangMap`, and this proves it stayed that way.
   */
  it("declares the same alternates the pages emit, x-default included", () => {
    const home = entries.find((e) => e.url === `${siteConfig.url}/es`);
    expect(home?.alternates?.languages).toEqual(hreflangMap(""));

    const caseStudy = entries.find((e) => e.url.endsWith(`/en/projects/${projectSlugs[0]}`));
    expect(caseStudy?.alternates?.languages).toEqual(hreflangMap(`/projects/${projectSlugs[0]}`));
  });

  it("ranks the home above the section indexes", () => {
    const home = entries.find((e) => e.url === `${siteConfig.url}/es`);
    const work = entries.find((e) => e.url === `${siteConfig.url}/es/proyectos`);
    expect(home?.priority).toBeGreaterThan(work?.priority ?? 0);
  });

  it("excludes internal projects, which would 404", () => {
    for (const p of projects.filter((x) => x.status === "internal")) {
      for (const locale of ["es", "en"]) {
        expect(urls).not.toContain(localeUrl(locale, `/projects/${p.slug}`));
      }
    }
  });

  it("includes the public internship case study", () => {
    expect(urls).toContain(`${siteConfig.url}/es/proyectos/honeywell`);
  });

  it("lists only final URLs: none of them is a redirect source", () => {
    const literalSources = new Set(legacyRedirects.map((r) => r.source));
    for (const url of urls) expect(literalSources.has(url.replace(siteConfig.url, ""))).toBe(false);
  });

  it("serves Spanish pages under Spanish paths", () => {
    expect(urls).toContain(`${siteConfig.url}/es/proyectos`);
    expect(urls).toContain(`${siteConfig.url}/es/certificaciones`);
    expect(urls).not.toContain(`${siteConfig.url}/es/projects`);
  });

  it("dates every entry by its content, not by the build", () => {
    for (const entry of entries) expect(entry.lastModified).toEqual(new Date(CONTENT_UPDATED_ON));
  });

  it("lists a case study's screenshots as absolute URLs", () => {
    const entry = entries.find((e) => e.url.endsWith("/en/projects/facturalandia"));
    expect(entry?.images?.length).toBeGreaterThan(1);
    for (const url of entry?.images ?? []) expect(url.startsWith(`${siteConfig.url}/`)).toBe(true);
  });
});
