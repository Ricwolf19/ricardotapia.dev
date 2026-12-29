import { describe, it, expect } from "vitest";
import { workProjects } from "@/data/projects";
import { sections } from "@/data/sections";
import { siteConfig } from "@/data/site";
import { caseStudyCopy, sectionCopy } from "@/lib/sectionCopy";

const LOCALES = ["es", "en"] as const;
/** What the layout's title template adds. */
const SUFFIX = ` | ${siteConfig.name}`;

const sectionCopies = LOCALES.flatMap((locale) =>
  sections.map((s) => ({ id: `${locale}/${s.key}`, ...sectionCopy(s.key, locale) })),
);
const caseCopies = LOCALES.flatMap((locale) =>
  workProjects.map((p) => ({ id: `${locale}/${p.slug}`, ...caseStudyCopy(p, locale) })),
);

describe("search copy", () => {
  it.each(sectionCopies)("$id fits a search result", ({ title, description }) => {
    expect((title + SUFFIX).length).toBeLessThanOrEqual(60);
    expect(description.length).toBeGreaterThanOrEqual(70);
    expect(description.length).toBeLessThanOrEqual(165);
  });

  it("fills every placeholder", () => {
    for (const { id, title, description } of [...sectionCopies, ...caseCopies]) {
      expect(`${title} ${description}`, id).not.toMatch(/[{}]|\s{2}| \./);
    }
  });

  it("gives every page its own title and description within a language", () => {
    for (const locale of LOCALES) {
      const own = [...sectionCopies, ...caseCopies].filter((c) => c.id.startsWith(locale));
      expect(new Set(own.map((c) => c.title)).size).toBe(own.length);
      expect(new Set(own.map((c) => c.description)).size).toBe(own.length);
    }
  });

  it("tops up a short tagline with the technologies, and leaves a long one alone", () => {
    const short = workProjects.find((p) => p.slug === "chachitos");
    const long = workProjects.find((p) => p.slug === "facturalandia");
    if (!short || !long) throw new Error("fixture projects missing");
    expect(caseStudyCopy(short, "en").description).toContain("Built with");
    expect(caseStudyCopy(long, "en").description).toBe(long.tagline.en);
  });
});
