import { OG_CONTENT_TYPE, OG_SIZE } from "@/lib/og";
import { pageOgRoute } from "@/lib/og-pages";

// This section's own card (lib/og-pages.ts); its page passes `ownImage: true`.
const route = pageOgRoute("certifications");

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const generateStaticParams = route.generateStaticParams;
export const generateImageMetadata = route.generateImageMetadata;

export default route.Image;
