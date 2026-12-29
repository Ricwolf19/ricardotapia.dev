import type { SiteConfig } from "@/types";

const githubUsername = process.env.GITHUB_USERNAME ?? "Ricwolf19";

export const siteConfig: SiteConfig = {
  name: "Ricardo Tapia",
  title: "Ricardo Tapia | Ingeniero de Software Full-Stack",
  description:
    "Ingeniero de software full-stack. Diseño y construyo ERP, plataformas SaaS, e-commerce, apps móviles e IA aplicada, de la arquitectura al despliegue.",
  // Canonical domain: the apex, which is Vercel's primary domain here (www 308s to it).
  // Pointing canonicals/hreflang at www would aim every signal at a redirect.
  // Override per-environment with NEXT_PUBLIC_SITE_URL.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://ricardotapia.dev",
  // One file feeds the favicon routes, the avatars and the Person JSON-LD image.
  avatar: "/me.jpg",
  location: {
    city: "Chihuahua",
    countryCode: "MX",
    countryName: "México",
    timeZone: "America/Chihuahua",
  },
  email: process.env.CONTACT_EMAIL ?? "rhtc19@gmail.com",
  locale: "es",
  expertise: [
    "Web Development",
    "ERP",
    "CFDI",
    "Applied AI",
    "Claude Code",
    "Playwright",
    "Mobile Apps",
    "React Native",
    "Expo",
    "Progressive Web Apps",
    "PWA",
    "SEO",
    "UI/UX Design",
    "Cloud Solutions",
    "Next.js",
    "React",
    "TypeScript",
    "Open Source",
  ],
  socials: {
    github: `https://github.com/${githubUsername}`,
    linkedin: "https://www.linkedin.com/in/ricardo-tapia-dev/",
    // Optional X/Twitter handle for twitter:creator (e.g. "@ricardotapia").
    x: process.env.TWITTER_HANDLE,
  },
};

export const githubUser = githubUsername;

/** Day the site's content last changed: the sitemap's <lastmod>. Bump it with the content. */
export const CONTENT_UPDATED_ON = "2026-12-29";
