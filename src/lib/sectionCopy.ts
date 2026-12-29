import type { Metadata } from "next";
import type { Project } from "@/types";
import { experiences } from "@/data/experience";
import { nowProjects, workProjects } from "@/data/projects";
import { sections, type SiteSection } from "@/data/sections";
import { stackGroups } from "@/data/stack";
import { localize } from "@/lib/localize";
import { pageMetadata } from "@/lib/seo";
import es from "../../messages/es.json";
import en from "../../messages/en.json";

// Message files, not getTranslations: the Open Graph cards read this while Next
// resolves metadata, outside next-intl's request scope (AGENTS.md, SEO invariant 10).
export const messagesFor = (locale: string) => (locale === "en" ? en : es);

export const fill = (template: string, values: Record<string, string | number>): string =>
  template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ""));

/** "A, B y C" / "A, B and C". */
const list = (locale: string, items: string[]): string =>
  new Intl.ListFormat(locale, { type: "conjunction" }).format(items);

/** How many technologies /stack shows; the desktop apps I work with are not counted as such. */
export const technologyCount = new Set(
  stackGroups.filter((g) => g.id !== "workflow").flatMap((g) => g.technologies.map((t) => t.slug)),
).size;

/** The facts a description may name, read from the data so the copy follows it. */
const facts = (key: SiteSection["key"], locale: string): Record<string, string | number> => {
  switch (key) {
    case "projects":
      return { projects: workProjects.length };
    case "experience":
      return {
        companies: list(
          locale,
          experiences.map((e) => e.company),
        ),
      };
    case "stack":
      return { technologies: technologyCount };
    case "now":
      return {
        count: nowProjects.length,
        names: list(
          locale,
          nowProjects.slice(0, 4).map((p) => localize(p.title, locale)),
        ),
      };
    default:
      return {};
  }
};

/**
 * A section's title and description for search results and link previews. Longer
 * and more specific than the heading on the page, which already has the page
 * around it.
 */
export const sectionCopy = (key: SiteSection["key"], locale: string) => {
  const copy = messagesFor(locale).seo[key];
  const path = sections.find((s) => s.key === key)?.href ?? "";
  return { title: copy.title, description: fill(copy.description, facts(key, locale)), path };
};

/** Metadata of a section page. Each one renders its own card, so no image is restated. */
export const sectionMetadata = (key: SiteSection["key"], locale: string): Metadata => {
  const { title, description, path } = sectionCopy(key, locale);
  return pageMetadata(locale, path, { title, description }, { ownImage: true });
};

/** Below this, a tagline leaves half of the search snippet empty. */
const SHORT_TAGLINE = 100;

/** A case study's title and description; a short tagline also names its main technologies. */
export const caseStudyCopy = (project: Project, locale: string) => {
  const copy = messagesFor(locale).seo.caseStudy;
  const tagline = localize(project.tagline, locale);
  const technologies = list(
    locale,
    project.technologies.slice(0, 3).map((t) => t.name),
  );
  return {
    title: fill(copy.title, { title: localize(project.title, locale) }),
    description:
      tagline.length < SHORT_TAGLINE && technologies
        ? fill(copy.builtWith, { tagline, technologies })
        : tagline,
  };
};
