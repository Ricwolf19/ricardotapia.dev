import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { siteConfig } from "@/data/site";
import { ogImageResponse, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { homeCard } from "@/lib/og-pages";
import { messagesFor } from "@/lib/sectionCopy";
import { OG_CARD_ID, OG_CARD_PARAM } from "@/lib/seo";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export const generateStaticParams = () =>
  routing.locales.map((locale) => ({ locale, ...OG_CARD_PARAM }));

/** Per-locale alt via generateImageMetadata; a static `alt` could not be localized. */
export const generateImageMetadata = async ({
  params,
}: {
  params: Promise<{ locale: string }>;
}) => {
  const { locale } = await params;
  return [
    {
      id: OG_CARD_ID,
      alt: `${siteConfig.name} | ${messagesFor(locale).home.intro.role}`,
      size,
      contentType,
    },
  ];
};

/**
 * The home card, and the fallback for a page in a locale without its own. Referenced explicitly by `defaultOgImage(locale)` in
 * lib/seo.ts, because declaring `openGraph` on a page drops the injected one.
 */
const Image = async ({ params }: { params: Promise<{ locale: string }> }) => {
  const { locale } = await params;
  if (!(routing.locales as readonly string[]).includes(locale)) notFound();

  return ogImageResponse(homeCard(locale));
};

export default Image;
