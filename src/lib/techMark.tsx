import { TechIcon, techColor } from "@/components/sections/TechIcon";

/**
 * A technology's logo as an SVG data URL, for Satori, which draws `<img>` but not
 * icon components. `ink` colours the brands that are black or white.
 */
export const techMarkDataUrl = async (slug: string, ink: string): Promise<string> => {
  // Imported on use: Next refuses a static react-dom/server import in the app directory.
  const { renderToStaticMarkup } = await import("react-dom/server");
  const markup = renderToStaticMarkup(<TechIcon slug={slug} />);
  const svg = markup
    .slice(markup.indexOf("<svg"), markup.lastIndexOf("</svg>") + "</svg>".length)
    .replaceAll("currentColor", techColor(slug) ?? ink);
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
};
