import type { Project, ProjectLink, SubApp } from "@/types";
import { agatesFromMexico } from "./agates-from-mexico";
import { biowarfare } from "./biowarfare";
import { cafeCombate } from "./cafe-combate";
import { chachitos } from "./chachitos";
import { corporativoFiscal } from "./corporativo-fiscal";
import { dannyCuevas } from "./danny-cuevas";
import { espau } from "./espau";
import { facturalandia } from "./facturalandia";
import { fantasticEnglishClass } from "./fantastic-english-class";
import { honeywell } from "./honeywell";
import { increscendo } from "./increscendo";
import { listkit } from "./listkit";
import { metri } from "./metri";
import { metriInfo } from "./metri-info";
import { portilloYYoung } from "./portillo-y-young";
import { uploaderkit } from "./uploaderkit";

/**
 * The catalog: one file per project, listed here in display order. Every visible
 * string is `Localized`, so a missing translation is a type error; read one with
 * `localize(project.tagline, locale)`.
 */
export const projects: Project[] = [
  facturalandia,
  corporativoFiscal,
  metriInfo,
  metri,
  listkit,
  uploaderkit,
  cafeCombate,
  agatesFromMexico,
  espau,
  honeywell,
  fantasticEnglishClass,
  increscendo,
  dannyCuevas,
  chachitos,
  portilloYYoung,
  biowarfare,
];

// ============================================
// Derived selectors (reuse across pages)
// ============================================

export const getProjectBySlug = (slug: string): Project | undefined =>
  projects.find((p) => p.slug === slug);

/** Whether a link can be opened by anyone (admin links are private by default). */
export const isPublicLink = (link: ProjectLink): boolean => link.public ?? link.type !== "admin";

/** Whether a monorepo app is publicly reachable (private by default). */
export const isPublicApp = (app: SubApp): boolean => app.public ?? false;

/**
 * Public, visitable URL of a project (landing or live site). Client apps that
 * require login do not expose a public URL -> returns undefined.
 */
export const getLiveUrl = (p: Project): string | undefined => {
  if (p.loginRequired) return undefined;
  return (
    p.links.find((l) => l.type === "landing" && isPublicLink(l))?.url ??
    p.links.find((l) => l.type === "live" && isPublicLink(l))?.url ??
    // A library has no app to open; its documentation site is the thing a
    // visitor can actually look at, and a better destination than the repo.
    p.links.find((l) => l.type === "docs" && isPublicLink(l))?.url
  );
};

/**
 * Any URL a visitor can open without an account, with its kind: a live/landing
 * site first, otherwise a public source repository. Returns undefined for
 * login-gated client apps. Used to surface only quickly-viewable work.
 */
export const getPublicUrl = (p: Project): { url: string; kind: "live" | "repo" } | undefined => {
  const live = getLiveUrl(p);
  if (live) return { url: live, kind: "live" };
  if (p.loginRequired) return undefined;
  const repo = p.links.find((l) => l.type === "repo" && isPublicLink(l))?.url ?? p.repoUrl;
  return repo ? { url: repo, kind: "repo" } : undefined;
};

/**
 * Projects visible in /projects (excludes internal).
 * Priority projects first (highlighted client apps), the rest after.
 */
export const workProjects = [...projects.filter((p) => p.status !== "internal")].sort(
  (a, b) => Number(Boolean(b.priority)) - Number(Boolean(a.priority)),
);

/**
 * Featured projects (Home), strongest own work first. Facturalandia is private,
 * so its row shows a lock and leads to the case study; the rest open right away.
 */
const FEATURED_ORDER = [
  "facturalandia",
  "metri-info",
  "listkit",
  "cafe-combate",
  "uploaderkit",
] as const;

export const featuredProjects: Project[] = FEATURED_ORDER.map(getProjectBySlug).filter(
  (p): p is Project => Boolean(p),
);

/** In-progress projects for /now. */
const NOW_ORDER = [
  "metri",
  "metri-info",
  "cafe-combate",
  "agates-from-mexico",
  "corporativo-fiscal",
  "increscendo",
  "facturalandia",
] as const;

export const nowProjects: Project[] = NOW_ORDER.map(getProjectBySlug).filter((p): p is Project =>
  Boolean(p),
);

/** Slugs with a navigable case study (excludes internal projects without a public page). */
export const projectSlugs = workProjects.map((p) => p.slug);
