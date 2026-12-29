import { ogImageResponse, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { siteConfig } from "@/data/site";

export const alt = "Ricardo Tapia | Full-Stack Software Engineer";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

/**
 * Language-neutral fallback card for routes outside a locale (the global
 * not-found). Locale pages use [locale]/opengraph-image.tsx, which localizes
 * the subtitle; case studies render their own.
 */
const Image = () =>
  ogImageResponse({
    title: siteConfig.name,
    subtitle: "Full-Stack Software Engineer",
    visual: { kind: "photo", src: siteConfig.avatar },
    url: siteConfig.url.replace(/^https?:\/\//, ""),
  });

export default Image;
