import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { getProjectBySlug, workProjects } from "@/data/projects";
import { localize } from "@/lib/localize";
import { siteConfig } from "@/data/site";
import { ogImageResponse, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { projectCard } from "@/lib/og-pages";
import { OG_CARD_ID, OG_CARD_PARAM } from "@/lib/seo";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

interface Params {
  params: Promise<{ locale: string; slug: string }>;
}

/** Prerender one card per locale × case study, so sharing a link never waits on
 * an on-demand render (scrapers time out fast and then cache the miss). */
export const generateStaticParams = () =>
  routing.locales.flatMap((locale) =>
    workProjects.map((p) => ({ locale, slug: p.slug, ...OG_CARD_PARAM })),
  );

/** The alt names the project; a static `alt` export would say "case study" for all. */
export const generateImageMetadata = async ({ params }: Params) => {
  const { locale, slug } = await params;
  const project = getProjectBySlug(slug);
  const title = project ? localize(project.title, locale) : slug;
  return [{ id: OG_CARD_ID, alt: `${title} | ${siteConfig.name}`, size, contentType }];
};

/**
 * Per-case-study Open Graph card: the project's cover beside its title, tagline
 * and stack. Overrides the locale card so a shared
 * case-study link previews as itself rather than as the homepage.
 */
const Image = async ({ params }: Params) => {
  const { locale, slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project || project.status === "internal") notFound();

  return ogImageResponse(projectCard(project, locale));
};

export default Image;
