// ============================================
// LOCALIZED TEXT
// ============================================
/** Visible text in every site language: leaving one out is a type error. */
export type Localized = { es: string; en: string };

// ============================================
// PROJECT
// ============================================
export type ProjectStatus = "production" | "development" | "archived" | "internal";
export type ProjectVisibility = "public" | "private" | "hybrid";
export type ProjectCategory =
  | "saas"
  | "ecommerce"
  | "erp"
  | "platform"
  | "marketing"
  | "oss"
  | "portfolio"
  | "game";

export interface Technology {
  name: string;
  slug: string;
  url: string; // Official site or reference, linked wherever the name is shown
}

// ============================================
// STACK (curated groups for /stack)
// ============================================
/** Group labels live in messages under `stack.groups.<id>`. */
export type StackGroupId =
  | "frontend"
  | "backend"
  | "database"
  | "devops"
  | "ai"
  | "testing"
  | "mobileGames"
  | "tooling"
  | "workflow";

export interface StackGroup {
  id: StackGroupId;
  /** Built with `techList()`, so every entry is a catalog technology. */
  technologies: Technology[];
}

export type ProjectLinkType = "live" | "repo" | "npm" | "docs" | "admin" | "landing";

export interface ProjectLink {
  label: Localized;
  url: string;
  type: ProjectLinkType;
  /**
   * Whether anyone can open the link without an account. Defaults are derived
   * from `type` (admin = private, everything else = public); set explicitly to
   * override (e.g. a public storefront vs. a private monorepo app).
   */
  public?: boolean;
}

export interface SubApp {
  name: Localized;
  slug: string;
  description: Localized;
  url?: string;
  features: Localized[];
  /** Monorepo apps are private (account required) unless marked public. */
  public?: boolean;
}

/** Why a project has no public URL: an intranet, or a repo with paid third-party assets. */
export type ProjectNoLinkReason = "internal" | "licensedAssets";

/** What Ricardo did on a project, shown near the top of its case study. */
export interface ProjectContribution {
  role: Localized;
  /** Free text that reads the same in both languages, e.g. "2024 – 2026". */
  period?: string;
  highlights: Localized[];
}

export interface Project {
  id: string; // UUID string. Future: Neon PK.
  slug: string; // URL-friendly: "cafe-combate"
  title: Localized;
  tagline: Localized; // One-liner for cards, meta description and OG
  status: ProjectStatus;
  visibility: ProjectVisibility;
  category: ProjectCategory;

  // Media
  /** Cover path: /images/projects/<slug>/cover.{jpg,png}, 16:10. */
  thumbnail: string;
  /** true once the cover file exists; until then cards draw a placeholder. */
  thumbnailReady?: boolean;
  gallery?: string[]; // R2 URLs

  // Links
  links: ProjectLink[];
  repoUrl?: string; // GitHub (if public)

  // Metadata
  startDate: string; // ISO 8601: "2024-03"
  launchDate?: string; // ISO 8601
  tags: string[];
  technologies: Technology[];

  contribution?: ProjectContribution;

  /** Set when `links` is empty on purpose; drives the card badge and case-study aside. */
  noLinkReason?: ProjectNoLinkReason;

  // Flags
  priority?: boolean; // Highlight on /work (priority projects with private access)
  loginRequired?: boolean; // Client app: requires an account to view

  /** Monorepo apps, listed on the case study. */
  apps?: SubApp[];
}

// ============================================
// EXPERIENCE
// ============================================
export type EmploymentType = "full-time" | "part-time" | "freelance" | "contract" | "internship";

export interface Experience {
  id: string;
  role: Localized;
  company: string;
  companyUrl?: string;
  location: Localized;
  type: EmploymentType;
  startDate: string; // ISO 8601
  endDate?: string;
  isCurrent: boolean;
  description: Localized;
  /** Bullet achievements. */
  highlights?: Localized[];
  /** Evidence photo under public/. */
  image?: ExperienceImage;
  technologies: Technology[];
  projects?: Project["slug"][]; // Slug references
}

export interface ExperienceImage {
  src: string;
  alt: Localized;
  /** Intrinsic pixel size, so next/image reserves the box without a layout shift. */
  width: number;
  height: number;
}

// ============================================
// EDUCATION
// ============================================
export interface Education {
  id: string;
  school: string;
  degree: Localized;
  startDate: string; // ISO 8601
  endDate?: string; // ISO 8601; omit when in progress
  isCurrent: boolean;
}

// ============================================
// CREDENTIALS
// ============================================
/**
 * Structurally the FileViewer's `ViewableFile`, restated here because the data
 * layer must not import from a component. The viewer's fields are optional; a
 * credential always knows its name and type, so these are required.
 */
export interface CredentialFile {
  url: string;
  fileName: string;
  mimeType: string;
}

export type CredentialStatus = "earned" | "in-progress" | "planned";
/** `certification` = industry credential (AWS…); `certificate` = course diploma. */
export type CredentialDocType = "degree" | "certificate" | "certification";

export interface Credential {
  id: string;
  title: Localized;
  issuer: string; // Proper noun, the same in every language
  docType: CredentialDocType;
  status: CredentialStatus;
  /** Study period (ISO 8601) — degrees, which span years. */
  startDate?: string;
  endDate?: string;
  /** Single issue date (ISO 8601) — one-off certificates, which do not. */
  issuedDate?: string;
  /** Planned exam/issue date for an upcoming credential; omit = "target TBD". */
  targetDate?: string;
  /** Issuer's public verification page, rendered as an outbound link. */
  verifyUrl?: string;
  /** Marks the card as highlighted. Position comes from the list order. */
  featured?: boolean;
  /** Card image, 900px wide, under public/credentials/previews/. */
  preview?: string;
  /** One file = single preview; several = gallery. Omit for upcoming credentials. */
  files?: CredentialFile[];
}

// ============================================
// SITE CONFIG
// ============================================
export interface SiteConfig {
  name: string;
  title: string;
  description: string;
  url: string;
  /** Site-root path of the author photo (public/). */
  avatar: string;
  /** Where the author is based: drives the sidebar clock, the OG cards and the Person schema. */
  location: { city: string; countryCode: string; countryName: string; timeZone: string };
  email: string; // ENV: CONTACT_EMAIL
  locale: "es" | "en";
  /** Topics the author works in: the Person schema's `knowsAbout`. */
  expertise: string[];
  socials: {
    github: string; // ENV: GITHUB_USERNAME
    linkedin?: string;
    x?: string; // X/Twitter handle for twitter:creator, e.g. "@ricardotapia" (ENV: TWITTER_HANDLE)
  };
}

// ============================================
// CONTACT FORM
// ============================================
export type ContactSubject = "project" | "job" | "consulting" | "collaboration" | "other";

// Typed result of the contact Server Action (Phase 2)
export type ContactErrorCode = "validation" | "rateLimit" | "recaptcha" | "email" | "unavailable";

export type ContactResult = { success: true } | { success: false; error: ContactErrorCode };
