import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { absoluteUrl, hreflangMap, localeUrl } from "@/lib/seo";
import { CONTENT_UPDATED_ON } from "@/data/site";
import { sections } from "@/data/sections";
import { getProjectBySlug, projectSlugs } from "@/data/projects";

/** Every locale-agnostic static route: the home plus the section table. */
export const STATIC_PATHS = ["", ...sections.map((s) => s.href)] as const;

/** Home outranks the section indexes, which outrank individual case studies. */
const priorityFor = (path: string): number => (path === "" ? 1 : 0.7);

/** Screenshots of a case study, so image search can find them. */
const projectImages = (slug: string): string[] => {
  const p = getProjectBySlug(slug);
  if (!p) return [];
  const cover = p.thumbnailReady && p.thumbnail ? [p.thumbnail] : [];
  return [...cover, ...(p.gallery ?? [])].map(absoluteUrl);
};

/**
 * Sitemap covering every locale-prefixed page plus each case study.
 *
 * Each locale gets its own `<url>` entry carrying the *full* reciprocal
 * alternate set (including `x-default`) — Google expects every language version
 * to be submitted on its own, not merely referenced as an alternate of the
 * other. The alternates come from the same `hreflangMap` the pages emit, so the
 * two can't drift apart.
 */
const sitemap = (): MetadataRoute.Sitemap => {
  const entries: MetadataRoute.Sitemap = [];
  // Never the build time: dates that move on every deploy are dates Google learns to ignore.
  const lastModified = new Date(CONTENT_UPDATED_ON);

  for (const locale of routing.locales) {
    for (const path of STATIC_PATHS) {
      entries.push({
        url: localeUrl(locale, path),
        lastModified,
        changeFrequency: "monthly",
        priority: priorityFor(path),
        alternates: { languages: hreflangMap(path) },
      });
    }
    for (const slug of projectSlugs) {
      entries.push({
        url: localeUrl(locale, `/projects/${slug}`),
        lastModified,
        changeFrequency: "monthly",
        priority: 0.6,
        alternates: { languages: hreflangMap(`/projects/${slug}`) },
        images: projectImages(slug),
      });
    }
  }

  return entries;
};

export default sitemap;
