import { CONTENT_UPDATED_ON, siteConfig } from "@/data/site";
import { education } from "@/data/education";
import { experiences } from "@/data/experience";
import { earnedCredentials } from "@/data/credentials";
import { localize } from "@/lib/localize";
import type { SiteSection } from "@/data/sections";
import { sectionCopy } from "@/lib/sectionCopy";
import { absoluteUrl, localeUrl, ogCardPath } from "@/lib/seo";

/**
 * Stable `@id` anchors. Every schema on the site references the same Person and
 * WebSite nodes by `@id` instead of re-describing them, so Google merges them
 * into one entity across pages rather than treating each page's copy as a
 * separate thing. Changing these URIs resets that consolidation.
 */
export const PERSON_ID = absoluteUrl("/#person");
export const WEBSITE_ID = absoluteUrl("/#website");

const personRef = { "@id": PERSON_ID };

const jobTitle = (locale: string): string =>
  locale === "en" ? "Full-Stack Software Engineer" : "Ingeniero de Software Full-Stack";

/** Schools deduped — two degrees from the same university is one `alumniOf`. */
const alumniOf = [...new Set(education.map((e) => e.school))].map((school) => ({
  "@type": "CollegeOrUniversity",
  name: school,
}));

const worksFor = experiences
  .filter((e) => e.isCurrent)
  .map((e) => ({
    "@type": "Organization",
    name: e.company,
    ...(e.companyUrl ? { url: e.companyUrl } : {}),
  }));

/** Earned credentials only: schema.org has no "pursuing" state, and claiming one would mislead. */
const hasCredential = (locale: string) =>
  earnedCredentials.map((c) => ({
    "@type": "EducationalOccupationalCredential",
    name: localize(c.title, locale),
    credentialCategory: c.docType === "degree" ? "degree" : "certificate",
    recognizedBy: { "@type": "Organization", name: c.issuer },
    ...(c.verifyUrl ? { url: c.verifyUrl } : {}),
  }));

/** The site's root entity. Emitted once per page from the locale layout. */
export const personSchema = (locale: string, description: string) => ({
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": PERSON_ID,
  name: siteConfig.name,
  url: localeUrl(locale),
  mainEntityOfPage: localeUrl(locale),
  image: absoluteUrl(siteConfig.avatar),
  jobTitle: jobTitle(locale),
  description,
  email: `mailto:${siteConfig.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: siteConfig.location.city,
    addressCountry: siteConfig.location.countryCode,
  },
  nationality: { "@type": "Country", name: siteConfig.location.countryName },
  knowsAbout: siteConfig.expertise,
  knowsLanguage: ["es", "en"],
  alumniOf,
  hasCredential: hasCredential(locale),
  ...(worksFor.length > 0 ? { worksFor } : {}),
  sameAs: [siteConfig.socials.github, siteConfig.socials.linkedin, siteConfig.socials.x].filter(
    Boolean,
  ),
});

export const websiteSchema = (locale: string, description: string) => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: siteConfig.name,
  url: localeUrl(locale),
  description,
  inLanguage: locale,
  author: personRef,
  publisher: personRef,
  copyrightHolder: personRef,
});

/** The home page — the canonical page *about* the Person, which is what ProfilePage means. */
export const profilePageSchema = (locale: string, name: string, description: string) => ({
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: localeUrl(locale),
  name,
  description,
  inLanguage: locale,
  isPartOf: { "@id": WEBSITE_ID },
  mainEntity: personRef,
});

/** What kind of page each section is; the rest are plain WebPages. */
const PAGE_TYPE: Partial<Record<SiteSection["key"], string>> = {
  projects: "CollectionPage",
  experience: "AboutPage",
  contact: "ContactPage",
};

/** A section page, in the same words as its <title> and description. */
export const sectionPageSchema = (locale: string, key: SiteSection["key"]) => {
  const { title, description, path } = sectionCopy(key, locale);
  return {
    "@context": "https://schema.org",
    "@type": PAGE_TYPE[key] ?? "WebPage",
    url: localeUrl(locale, path),
    name: title,
    description,
    inLanguage: locale,
    isPartOf: { "@id": WEBSITE_ID },
    about: personRef,
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: localeUrl(locale, ogCardPath(path)),
    },
  };
};

/** `/projects`: the section page plus an ordered list of its case studies. */
export const collectionPageSchema = (
  locale: string,
  projects: readonly { slug: string; name: string }[],
) => ({
  ...sectionPageSchema(locale, "projects"),
  mainEntity: {
    "@type": "ItemList",
    numberOfItems: projects.length,
    itemListElement: projects.map(({ slug, name }, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      url: localeUrl(locale, `/projects/${slug}`),
    })),
  },
});

/** One case study. `codeRepository` only exists on SoftwareSourceCode, so open-source work is that. */
export const creativeWorkSchema = (
  locale: string,
  work: {
    slug: string;
    title: string;
    description: string;
    /** Site-root path of the cover. */
    image?: string;
    keywords: string[];
    liveUrl?: string;
    repoUrl?: string;
  },
) => ({
  "@context": "https://schema.org",
  "@type": work.repoUrl ? "SoftwareSourceCode" : "CreativeWork",
  name: work.title,
  headline: work.title,
  description: work.description,
  url: localeUrl(locale, `/projects/${work.slug}`),
  inLanguage: locale,
  isPartOf: { "@id": WEBSITE_ID },
  ...(work.image ? { image: absoluteUrl(work.image) } : {}),
  // The page, not the project: a project's launch says nothing about when this was written.
  dateModified: CONTENT_UPDATED_ON,
  keywords: work.keywords.join(", "),
  author: personRef,
  creator: personRef,
  ...(work.liveUrl ? { sameAs: work.liveUrl } : {}),
  ...(work.repoUrl ? { codeRepository: work.repoUrl } : {}),
});

export interface BreadcrumbItem {
  name: string;
  /** Locale-agnostic route ("", "/projects", "/projects/metri-info"). */
  path: string;
}

export const breadcrumbSchema = (locale: string, items: BreadcrumbItem[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((c, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: c.name,
    item: localeUrl(locale, c.path),
  })),
});
