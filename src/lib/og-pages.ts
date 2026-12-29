import { notFound } from "next/navigation";
import type { Project } from "@/types";
import { routing } from "@/i18n/routing";
import { isLocale } from "@/i18n/preferredLocale";
import { siteConfig } from "@/data/site";
import { workFilters } from "@/data/constants";
import { experiences } from "@/data/experience";
import { stackHighlights } from "@/data/stack";
import { earnedCredentials } from "@/data/credentials";
import { nowProjects, workProjects } from "@/data/projects";
import type { SiteSection } from "@/data/sections";
import { localize } from "@/lib/localize";
import { ogImageResponse, OG_CONTENT_TYPE, OG_SIZE, type OgCardProps } from "@/lib/og";
import { fill, messagesFor, sectionCopy, technologyCount } from "@/lib/sectionCopy";
import { localeUrl, OG_CARD_ID, OG_CARD_PARAM } from "@/lib/seo";
import { formatDateRange } from "@/lib/utils";

/** Section pages with their own Open Graph card. Home and case studies have theirs below. */
export type OgPage = SiteSection["key"];

/** A page's address as the card prints it, without the protocol. */
const printedUrl = (locale: string, path = ""): string =>
  localeUrl(locale, path).replace(/^https?:\/\//, "");

const covers = (projects: Project[]): string[] =>
  projects.flatMap((p) => (p.thumbnailReady && p.thumbnail ? [p.thumbnail] : [])).slice(0, 3);

/** "in/ricardo-tapia-dev": the label above it already names the site. */
const profileHandle = (url: string): string => new URL(url).pathname.replace(/^\/|\/$/g, "");

/** The home page and anything in a locale without a card of its own. */
export const homeCard = (locale: string): OgCardProps => {
  const m = messagesFor(locale);
  return {
    eyebrow: m.og.portfolio,
    title: siteConfig.name,
    subtitle: m.home.intro.role,
    chips: stackHighlights.slice(0, 4).map((t) => t.name),
    visual: { kind: "photo", src: siteConfig.avatar },
    url: printedUrl(locale),
  };
};

/**
 * What each section's card says and shows, in the page's language: the page's
 * heading and lede, and the thing the page is about (project
 * covers, employers, logos, certificates).
 */
export const pageCard = (page: OgPage, locale: string): OgCardProps => {
  const m = messagesFor(locale);
  const { path } = sectionCopy(page, locale);
  const copy = m[page === "projects" ? "work" : page];
  const base = {
    eyebrow: siteConfig.name,
    title: copy.title,
    subtitle: copy.subtitle,
    url: printedUrl(locale, path),
  };

  switch (page) {
    case "projects": {
      const categories = new Set(workProjects.map((p) => p.category));
      return {
        ...base,
        chips: workFilters
          .filter((f) => f.value !== "all" && categories.has(f.value))
          .map((f) => m.work[f.messageKey as keyof typeof m.work] as string),
        visual: { kind: "images", srcs: covers(workProjects) },
      };
    }
    case "experience":
      return {
        ...base,
        visual: {
          kind: "list",
          title: m.og.roles,
          items: experiences.map((e) => ({
            label: e.company,
            note: formatDateRange(e.startDate, e.endDate, locale, m.experience.current),
          })),
        },
      };
    case "stack":
      return {
        ...base,
        chips: [fill(m.og.technologyCount, { count: technologyCount })],
        visual: { kind: "logos", slugs: stackHighlights.map((t) => t.slug) },
      };
    case "certifications":
      return {
        ...base,
        visual: {
          kind: "images",
          srcs: earnedCredentials.flatMap((c) => (c.preview ? [c.preview] : [])).slice(0, 3),
        },
      };
    case "now":
      return { ...base, visual: { kind: "images", srcs: covers(nowProjects) } };
    case "contact":
      return {
        ...base,
        visual: {
          kind: "list",
          title: m.og.channels,
          items: [
            { label: "Email", note: siteConfig.email },
            ...(siteConfig.socials.linkedin
              ? [{ label: "LinkedIn", note: profileHandle(siteConfig.socials.linkedin) }]
              : []),
            { label: "GitHub", note: profileHandle(siteConfig.socials.github) },
          ],
        },
      };
  }
};

/** A case study: its cover, or its technologies when there is nothing to show. */
export const projectCard = (project: Project, locale: string): OgCardProps => {
  const m = messagesFor(locale);
  const [cover] = covers([project]);
  const category = workFilters.find((f) => f.value === project.category);
  const kind = category && (m.work[category.messageKey as keyof typeof m.work] as string);
  return {
    eyebrow: [m.og.caseStudy, kind].filter(Boolean).join(" / "),
    title: localize(project.title, locale),
    subtitle: localize(project.tagline, locale),
    // Without a cover the logos already name the technologies.
    chips: cover ? project.technologies.slice(0, 4).map((t) => t.name) : [],
    visual: cover
      ? { kind: "images", srcs: [cover] }
      : { kind: "logos", slugs: project.technologies.map((t) => t.slug) },
    url: printedUrl(locale, `/projects/${project.slug}`),
  };
};

type ImageProps = { params: Promise<{ locale: string }> };

/**
 * Everything a section's `opengraph-image.tsx` exports, so each of those files is
 * a few lines naming its page. One card per locale, prerendered at build:
 * scrapers time out fast and then cache the miss.
 */
export const pageOgRoute = (page: OgPage) => ({
  generateStaticParams: () => routing.locales.map((locale) => ({ locale, ...OG_CARD_PARAM })),
  /** Localized alt; a static `alt` export could not be. */
  generateImageMetadata: async ({ params }: ImageProps) => {
    const { locale } = await params;
    const alt = `${pageCard(page, locale).title} | ${siteConfig.name}`;
    return [{ id: OG_CARD_ID, alt, size: OG_SIZE, contentType: OG_CONTENT_TYPE }];
  },
  Image: async ({ params }: ImageProps) => {
    const { locale } = await params;
    if (!isLocale(locale)) notFound();
    return ogImageResponse(pageCard(page, locale));
  },
});
