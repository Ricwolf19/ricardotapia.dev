import type { Project, ProjectLink, SubApp } from "@/types";
import { getLiveUrl, isPublicApp, isPublicLink, workProjects } from "@/data/projects";
import { localize } from "./localize";
import { getProjectContent } from "./mdx";
import { caseStudyCopy } from "./sectionCopy";

const toLink = (link: ProjectLink, locale: string) => ({
  label: localize(link.label, locale),
  url: link.url,
});

const toApp = (app: SubApp, locale: string) => ({
  slug: app.slug,
  name: localize(app.name, locale),
  description: localize(app.description, locale),
  features: app.features.map((f) => localize(f, locale)),
  url: app.url,
});

const toNeighbor = (project: Project | undefined, locale: string) =>
  project && { slug: project.slug, title: localize(project.title, locale) };

/**
 * Everything a case-study page shows, already in the page's language and with
 * links and apps split by whether a visitor can open them. Null for an unknown
 * or internal project, which has no page. Server only: it reads the MDX body.
 */
export const getCaseStudy = async (slug: string, locale: string) => {
  // workProjects excludes internal projects and carries the prev/next order.
  const index = workProjects.findIndex((p) => p.slug === slug);
  const project = workProjects[index];
  if (!project) return null;

  const content = await getProjectContent(slug, locale);
  if (!content) throw new Error(`Missing content/projects/<locale>/${slug}.mdx`);

  const { links, apps = [], contribution } = project;
  const seo = caseStudyCopy(project, locale);

  return {
    slug,
    title: localize(project.title, locale),
    tagline: localize(project.tagline, locale),
    /** For search results and share cards, not for the page itself. */
    seoTitle: seo.title,
    seoDescription: seo.description,
    category: project.category,
    status: project.status,
    technologies: project.technologies,
    keywords: project.tags,
    datePublished: project.launchDate ?? project.startDate,
    /** MDX source and the locale it is written in (differs from `locale` on fallback). */
    content,
    cover: project.thumbnailReady ? project.thumbnail : undefined,
    gallery: project.gallery ?? [],
    contribution: contribution && {
      role: localize(contribution.role, locale),
      period: contribution.period,
      highlights: contribution.highlights.map((h) => localize(h, locale)),
    },
    publicLinks: links.filter(isPublicLink).map((l) => toLink(l, locale)),
    privateLinks: links.filter((l) => !isPublicLink(l)).map((l) => toLink(l, locale)),
    /** Why there is nothing to open; only set when the project has no links at all. */
    noLinkReason: links.length === 0 ? project.noLinkReason : undefined,
    publicApps: apps.filter(isPublicApp).map((a) => toApp(a, locale)),
    privateApps: apps.filter((a) => !isPublicApp(a)).map((a) => toApp(a, locale)),
    liveUrl: getLiveUrl(project),
    repoUrl: project.repoUrl,
    prev: toNeighbor(workProjects[index - 1], locale),
    next: toNeighbor(workProjects[index + 1], locale),
  };
};

export type CaseStudy = NonNullable<Awaited<ReturnType<typeof getCaseStudy>>>;
