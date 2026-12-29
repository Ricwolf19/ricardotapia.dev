import { experiences } from "@/data/experience";
import { getProjectBySlug, workProjects } from "@/data/projects";
import { localize } from "@/lib/localize";

export interface TechUsage {
  /** Case studies built with it, in catalog order. */
  projects: { slug: string; title: string }[];
  /** Employers and clients where it was part of the job, or of a project made for them. */
  companies: string[];
}

/** Where a technology was really used: derived from the catalog, never typed by hand. */
export const techUsage = (techSlug: string, locale: string): TechUsage => ({
  projects: workProjects
    .filter((p) => p.technologies.some((t) => t.slug === techSlug))
    .map((p) => ({ slug: p.slug, title: localize(p.title, locale) })),
  companies: experiences
    .filter((e) => {
      const built = (e.projects ?? []).flatMap(
        (slug) => getProjectBySlug(slug)?.technologies ?? [],
      );
      return [...e.technologies, ...built].some((t) => t.slug === techSlug);
    })
    .map((e) => e.company),
});
