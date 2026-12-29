import { existsSync } from "node:fs";
import path from "node:path";
import { describe, it, expect } from "vitest";
import { sections } from "@/data/sections";
import { workProjects } from "@/data/projects";
import { homeCard, pageCard, projectCard } from "@/lib/og-pages";

const LOCALES = ["es", "en"] as const;
/** Every section page; the home ("") uses the locale card in app/[locale]. */
const PAGES = sections.map((s) => s.key);

describe("section Open Graph cards", () => {
  it.each(PAGES)("/%s renders its own card and Twitter twin", (page) => {
    const dir = path.join(process.cwd(), "src", "app", "[locale]", page);
    expect(existsSync(path.join(dir, "opengraph-image.tsx"))).toBe(true);
    expect(existsSync(path.join(dir, "twitter-image.tsx"))).toBe(true);
  });

  it.each(PAGES.flatMap((page) => LOCALES.map((locale) => [page, locale] as const)))(
    "/%s says something in %s",
    (page, locale) => {
      const card = pageCard(page, locale);
      expect(card.title.length).toBeGreaterThan(0);
      expect(card.subtitle.length).toBeGreaterThan(0);
    },
  );

  it("speaks the page's language", () => {
    expect(pageCard("experience", "es").title).not.toBe(pageCard("experience", "en").title);
  });

  it("shows something beside the words, from a file that exists", () => {
    const cards = LOCALES.flatMap((locale) => [
      homeCard(locale),
      ...PAGES.map((page) => pageCard(page, locale)),
      ...workProjects.map((p) => projectCard(p, locale)),
    ]);
    for (const { visual } of cards) {
      expect(visual).toBeDefined();
      const files =
        visual?.kind === "images" ? visual.srcs : visual?.kind === "photo" ? [visual.src] : [];
      if (visual?.kind === "images") expect(files.length).toBeGreaterThan(0);
      for (const file of files) {
        expect(existsSync(path.join(process.cwd(), "public", file)), file).toBe(true);
      }
    }
  });

  it("prints the page's own public address", () => {
    expect(pageCard("projects", "es").url).toBe("ricardotapia.dev/es/proyectos");
    expect(homeCard("en").url).toBe("ricardotapia.dev/en");
  });
});
