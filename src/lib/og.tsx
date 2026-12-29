import { promises as fs } from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { techMarkDataUrl } from "@/lib/techMark";

/** Open Graph / Twitter card dimensions — the size every scraper crops to. */
export const OG_SIZE = { width: 1200, height: 630 } as const;
/** JPEG: with screenshots a PNG passes the ~600 KB some chat apps stop loading at. */
export const OG_CONTENT_TYPE = "image/jpeg";

// Hex literals, not CSS vars: Satori resolves no cascade. Kept in sync with the
// dark theme tokens in src/styles/globals.css.
const BACKGROUND = "#0c0c0f";
const FOREGROUND = "#f4f4f5";
const MUTED = "#a1a1aa";
const DIM = "#8e8e98";
const BORDER = "#3f3f46";
const SURFACE = "#16161a";

const PADDING = 72;
const RULE = 10;
/** Where the right-hand visual starts; the text column ends a gap before it. */
const VISUAL_LEFT = 700;
/** Usable text width: the whole card, or the column left of a visual. */
export const FULL_WIDTH = OG_SIZE.width - PADDING * 2 - RULE;
export const COLUMN_WIDTH = VISUAL_LEFT - PADDING - RULE - 48;

/** Mean glyph width as a fraction of the font size, per face. */
export const SANS_GLYPH = 0.52;
export const MONO_GLYPH = 0.6;
/** Headings are set tighter than running mono text. */
const HEADING_GLYPH = MONO_GLYPH - 0.03;

/**
 * Satori has no text metrics to reflow against, so nothing here can rely on the
 * browser shrinking text to fit: overflow silently runs off the canvas. The
 * helpers below estimate from character count instead.
 */
export const charsPerLine = (fontSize: number, glyph: number, width: number): number =>
  Math.floor(width / (fontSize * glyph));

/** Lines a text takes when broken between words, as the renderer breaks it. */
export const lineCount = (text: string, perLine: number): number => {
  let lines = 1;
  let used = 0;
  for (const word of text.split(" ")) {
    const next = used === 0 ? word.length : used + 1 + word.length;
    if (next > perLine && used > 0) {
      lines += 1;
      used = word.length;
    } else {
      used = next;
    }
  }
  return lines;
};

const HEADING_SIZES = [100, 84, 68, 58, 50, 42] as const;

/** The largest heading that keeps every word whole and the title within three lines. */
export const headingSize = (title: string, width: number): number => {
  const longestWord = Math.max(...title.split(" ").map((w) => w.length));
  return (
    HEADING_SIZES.find((size) => {
      const perLine = charsPerLine(size, HEADING_GLYPH, width);
      // The big sizes are for one line: more would squeeze out what follows.
      const maxLines = size > 58 ? 1 : size > 50 ? 2 : 3;
      return longestWord <= perLine && lineCount(title, perLine) <= maxLines;
    }) ?? 42
  );
};

/** Larger type for a short subtitle, smaller for a long one, before cutting anything. */
const SUBTITLES = [
  { size: 30, lines: 4 },
  { size: 25, lines: 5 },
] as const;

/** A subtitle at the largest size it fits whole, cut at the smallest when it fits at none. */
export const fitSubtitle = (text: string, width: number): { text: string; size: number } => {
  for (const { size, lines } of SUBTITLES) {
    if (lineCount(text, charsPerLine(size, SANS_GLYPH, width)) <= lines) return { text, size };
  }
  const { size, lines } = SUBTITLES[1];
  const perLine = charsPerLine(size, SANS_GLYPH, width);
  // 0.9: lines break between words, so the last few characters of each go unused.
  return { text: truncate(text, Math.floor(perLine * lines * 0.9)), size };
};

const URL_SIZE = 20;

const CHIP_SIZE = 20;
const CHIP_GAP = 10;

/**
 * The leading chips that fit in `width`, at most five. Text plus padding and
 * border per chip; a chip that would cross the edge is dropped with all after it.
 */
export const fitChips = (chips: string[], width: number): string[] => {
  const kept: string[] = [];
  let used = 0;
  for (const chip of chips.slice(0, 5)) {
    const next =
      used + (kept.length > 0 ? CHIP_GAP : 0) + chip.length * CHIP_SIZE * MONO_GLYPH + 35;
    if (next > width) break;
    kept.push(chip);
    used = next;
  }
  return kept;
};

/** Truncate on a word boundary; taglines are prose and vary wildly in length. */
export const truncate = (text: string, max: number): string => {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).trimEnd()}…`;
};

/**
 * Geist, vendored as TTF (OFL, see og-fonts/LICENSE.txt) because Satori cannot
 * read the woff2 next/font ships and must not depend on the network at build.
 * Read once per process.
 */
const FONT_DIR = path.join(process.cwd(), "src", "lib", "og-fonts");
type OgFonts = NonNullable<ConstructorParameters<typeof ImageResponse>[1]>["fonts"];
let fontsPromise: Promise<OgFonts> | undefined;

const loadFonts = () =>
  (fontsPromise ??= Promise.all([
    fs.readFile(path.join(FONT_DIR, "Geist-Regular.ttf")),
    fs.readFile(path.join(FONT_DIR, "GeistMono-Medium.ttf")),
  ]).then(([sans, mono]) => [
    { name: "Geist", data: sans, weight: 400 as const, style: "normal" as const },
    { name: "Geist Mono", data: mono, weight: 500 as const, style: "normal" as const },
  ]));

const SANS = "Geist, sans-serif";
const MONO = "'Geist Mono', monospace";

/** What the right half of a card shows. Image paths are site-root paths under `public/`. */
export type OgVisual =
  /** One to three images, the first in front: project covers, certificates. */
  | { kind: "images"; srcs: string[] }
  /** Technology logos, by slug. */
  | { kind: "logos"; slugs: string[] }
  /** A short list: each line with a smaller one under it. */
  | { kind: "list"; title: string; items: { label: string; note: string }[] }
  /** The author's photo. */
  | { kind: "photo"; src: string };

export interface OgCardProps {
  /** Small uppercase mono label above the title (section, category). */
  eyebrow?: string;
  title: string;
  /** A sentence or two under the title; shrinks, then truncates, to fit. */
  subtitle: string;
  /** Short facts under the subtitle; only as many as fit on one row. */
  chips?: string[];
  visual?: OgVisual;
  /** The page's address, printed at the bottom ("ricardotapia.dev/es/proyectos"). */
  url: string;
}

/** An image from `public/`, cropped from its top to the box it fills, as Satori needs it. */
const publicImage = async (src: string, width: number, height: number): Promise<string> => {
  const image = await sharp(path.join(process.cwd(), "public", src))
    .resize(width, height, { fit: "cover", position: "top" })
    .jpeg({ quality: 90 })
    .toBuffer();
  return `data:image/jpeg;base64,${image.toString("base64")}`;
};

/** Boxes for one, two or three images, front first. They run off the right edge. */
const IMAGE_BOXES = [
  [{ left: VISUAL_LEFT, top: 130, width: 592, height: 370 }],
  [
    { left: VISUAL_LEFT, top: 262, width: 464, height: 290 },
    { left: VISUAL_LEFT + 130, top: 78, width: 464, height: 290 },
  ],
  [
    { left: VISUAL_LEFT, top: 318, width: 400, height: 250 },
    { left: VISUAL_LEFT + 80, top: 190, width: 400, height: 250 },
    { left: VISUAL_LEFT + 160, top: 62, width: 400, height: 250 },
  ],
] as const;

const Images = async (srcs: string[]) => {
  const boxes = IMAGE_BOXES[Math.min(srcs.length, IMAGE_BOXES.length) - 1] ?? [];
  const placed = await Promise.all(
    boxes.map(async (box, i) => ({
      box,
      // Twice the box, so the cover stays sharp when a scraper scales the card.
      src: await publicImage(srcs[i] ?? "", box.width * 2, box.height * 2),
    })),
  );
  // Painted back to front: Satori has no z-index.
  return placed.reverse().map(({ box, src }) => (
    // eslint-disable-next-line @next/next/no-img-element -- Satori markup, not the DOM
    <img
      key={box.top}
      src={src}
      alt=""
      width={box.width}
      height={box.height}
      style={{
        position: "absolute",
        left: box.left,
        top: box.top,
        borderRadius: 14,
        border: `2px solid ${BORDER}`,
        boxShadow: "0 20px 50px rgba(0,0,0,0.6)",
      }}
    />
  ));
};

const Logos = async (slugs: string[]) => {
  // Some technologies share a mark (React and React Native): draw it once.
  const all = await Promise.all(slugs.map((slug) => techMarkDataUrl(slug, FOREGROUND)));
  const unique = [...new Set(all)].slice(0, 12);
  // Whole rows of three; a lone last tile looks like a mistake.
  const marks = unique.slice(0, Math.max(3, unique.length - (unique.length % 3)));
  return (
    <div
      style={{
        position: "absolute",
        left: VISUAL_LEFT,
        top: 0,
        bottom: 0,
        width: OG_SIZE.width - VISUAL_LEFT - PADDING,
        display: "flex",
        flexWrap: "wrap",
        alignContent: "center",
        gap: 20,
      }}
    >
      {marks.map((src) => (
        <div
          key={src}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 128,
            height: 116,
            borderRadius: 16,
            border: `1.5px solid ${BORDER}`,
            background: SURFACE,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- Satori markup, not the DOM */}
          <img src={src} alt="" width={56} height={56} />
        </div>
      ))}
    </div>
  );
};

const List = ({ title, items }: { title: string; items: { label: string; note: string }[] }) => (
  <div
    style={{
      position: "absolute",
      left: VISUAL_LEFT,
      top: 0,
      bottom: 0,
      width: OG_SIZE.width - VISUAL_LEFT - PADDING,
      display: "flex",
      alignItems: "center",
    }}
  >
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 24,
        width: "100%",
        padding: "32px 34px",
        borderRadius: 20,
        border: `1.5px solid ${BORDER}`,
        background: SURFACE,
      }}
    >
      <div style={{ fontFamily: MONO, fontSize: 20, color: DIM }}>{title}</div>
      {items.slice(0, 4).map((item) => (
        <div key={item.label} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <div style={{ fontSize: 30 }}>{item.label}</div>
          <div style={{ fontFamily: MONO, fontSize: 19, color: MUTED }}>{item.note}</div>
        </div>
      ))}
    </div>
  </div>
);

const Photo = async (src: string) => {
  const size = 340;
  return (
    // eslint-disable-next-line @next/next/no-img-element -- Satori markup, not the DOM
    <img
      src={await publicImage(src, size * 2, size * 2)}
      alt=""
      width={size}
      height={size}
      style={{
        position: "absolute",
        left: OG_SIZE.width - PADDING - size,
        top: (OG_SIZE.height - size) / 2,
        borderRadius: "50%",
        border: `4px solid ${FOREGROUND}`,
      }}
    />
  );
};

const drawVisual = (visual: OgVisual) => {
  switch (visual.kind) {
    case "images":
      return Images(visual.srcs);
    case "logos":
      return Logos(visual.slugs);
    case "list":
      return <List title={visual.title} items={visual.items} />;
    case "photo":
      return Photo(visual.src);
  }
};

const Chip = ({ children }: { children: string }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      height: 40,
      padding: "0 16px",
      border: `1.5px solid ${BORDER}`,
      borderRadius: 999,
      fontFamily: MONO,
      fontSize: CHIP_SIZE,
      color: MUTED,
    }}
  >
    {children}
  </div>
);

/**
 * The site's single Open Graph card design: ink on near-black, Geist Mono
 * headings, an ink rule on the left, what the page says in a column and what it
 * shows on the right. Pages describe a card as data (lib/og-pages.ts); this
 * draws it, so every route's `opengraph-image.tsx` stays identical.
 */
export const ogImageResponse = async ({
  eyebrow,
  title,
  subtitle,
  chips,
  visual,
  url,
}: OgCardProps) => {
  const [fonts, art] = await Promise.all([loadFonts(), visual ? drawVisual(visual) : null]);
  const width = visual ? COLUMN_WIDTH : FULL_WIDTH;
  const shownChips = fitChips(chips ?? [], width);
  const lede = fitSubtitle(subtitle, width);
  // A long address shrinks to stay on its line.
  const urlSize = Math.min(URL_SIZE, Math.floor(width / (url.length * MONO_GLYPH)));

  const png = new ImageResponse(
    <div
      style={{
        height: "100%",
        width: "100%",
        display: "flex",
        background: BACKGROUND,
        color: FOREGROUND,
        fontFamily: SANS,
        position: "relative",
      }}
    >
      {/* Ink rule along the left edge. */}
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: 0,
          width: RULE,
          background: FOREGROUND,
        }}
      />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: width + PADDING + RULE,
          padding: `${PADDING - 8}px 0 ${PADDING - 8}px ${PADDING + RULE}px`,
        }}
      >
        <div
          style={{
            display: "flex",
            height: 28,
            fontFamily: MONO,
            fontSize: 20,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: DIM,
          }}
        >
          {eyebrow ?? ""}
        </div>

        <div style={{ display: "flex", flexDirection: "column", width }}>
          <div
            style={{
              fontFamily: MONO,
              fontSize: headingSize(title, width),
              fontWeight: 500,
              letterSpacing: "-0.03em",
              lineHeight: 1.08,
            }}
          >
            {title}
          </div>
          <div style={{ width: 96, height: 4, background: FOREGROUND, margin: "24px 0" }} />
          <div style={{ fontSize: lede.size, color: MUTED, lineHeight: 1.35 }}>{lede.text}</div>
          {shownChips.length > 0 && (
            <div style={{ display: "flex", gap: CHIP_GAP, marginTop: 26 }}>
              {shownChips.map((chip) => (
                <Chip key={chip}>{chip}</Chip>
              ))}
            </div>
          )}
        </div>

        <div style={{ fontFamily: MONO, fontSize: urlSize, color: FOREGROUND }}>{url}</div>
      </div>

      {art}
    </div>,
    { ...OG_SIZE, fonts },
  );

  const jpeg = await sharp(Buffer.from(await png.arrayBuffer()))
    .jpeg({ quality: 88, chromaSubsampling: "4:4:4" })
    .toBuffer();
  return new Response(new Uint8Array(jpeg), {
    // What ImageResponse sends: a card never changes within a deploy.
    headers: {
      "content-type": OG_CONTENT_TYPE,
      "cache-control":
        process.env.NODE_ENV === "development"
          ? "no-cache, no-store"
          : "public, immutable, no-transform, max-age=31536000",
    },
  });
};
