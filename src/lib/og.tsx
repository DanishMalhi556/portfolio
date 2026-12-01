import { ImageResponse } from "next/og";
import type { ReactNode } from "react";
import { site } from "@/content/site";

// Shared look for generated Open Graph images: off-white page, giant display type, green "open" dot.

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const C = {
  bg: "#fbfaf5",
  fg: "#0e0e0e",
  muted: "#6b6a65",
  line: "#0e0e0e26",
  accent: "#6656d6",
  live: "#84cc16",
};

/** Fetches a Google Font subset as TTF (satori can't read woff2). Falls back to the default font on failure. */
async function loadFont(family: string, weight: number, text: string) {
  try {
    const css = await (
      await fetch(
        `https://fonts.googleapis.com/css2?family=${family}:wght@${weight}&text=${encodeURIComponent(text)}`,
      )
    ).text();
    const url = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
    return url ? await (await fetch(url)).arrayBuffer() : null;
  } catch {
    return null;
  }
}

type Props = { eyebrow: string; title: string; footer: string; titleSize?: number };

export async function renderOg({ eyebrow, title, footer, titleSize = 132 }: Props) {
  const mono = [eyebrow, footer, site.status.label, site.shortName, site.seo.url].join(" ").toUpperCase();
  const [display, label] = await Promise.all([
    loadFont("Inter+Tight", 800, title.toUpperCase() + site.shortName),
    loadFont("JetBrains+Mono", 400, mono),
  ]);
  const fonts = [
    display && { name: "Display", data: display, weight: 800 as const, style: "normal" as const },
    label && { name: "Mono", data: label, weight: 400 as const, style: "normal" as const },
  ].filter(Boolean) as { name: string; data: ArrayBuffer; weight: 800 | 400; style: "normal" }[];

  const labelStyle = {
    fontFamily: "Mono",
    fontSize: 22,
    letterSpacing: "0.08em",
    textTransform: "uppercase" as const,
  };

  const content: ReactNode = (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: C.bg,
        color: C.fg,
        padding: "56px 64px",
        position: "relative",
      }}
    >
      {/* Blueprint lines */}
      <div
        style={{ position: "absolute", left: 64, top: 0, bottom: 0, borderLeft: `2px dashed ${C.line}` }}
      />
      <div
        style={{ position: "absolute", right: 64, top: 0, bottom: 0, borderLeft: `2px dashed ${C.line}` }}
      />
      <div style={{ position: "absolute", left: 0, right: 0, top: 128, borderTop: `2px dashed ${C.line}` }} />

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", ...labelStyle }}>
        <span style={{ color: C.muted }}>{eyebrow}</span>
        <span style={{ fontFamily: "Display", fontSize: 40, letterSpacing: "-0.04em" }}>
          {site.shortName}
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            fontFamily: "Display",
            fontSize: titleSize,
            lineHeight: 0.9,
            letterSpacing: "-0.045em",
            textTransform: "uppercase",
            display: "flex",
            flexWrap: "wrap",
          }}
        >
          {title}
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", ...labelStyle }}>
        <span style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <span style={{ width: 16, height: 16, borderRadius: 999, background: C.live }} />
          {footer}
        </span>
        <span style={{ color: C.muted }}>{site.seo.url.replace(/^https?:\/\//, "")}</span>
      </div>
    </div>
  );

  return new ImageResponse(content, { ...ogSize, fonts: fonts.length ? fonts : undefined });
}
