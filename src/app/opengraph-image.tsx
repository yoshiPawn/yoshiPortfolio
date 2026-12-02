import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name} — ${site.author}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Default share image (Latin text only, so no font file is required). */
export default function OpengraphImage() {
  const corner = (pos: Record<string, number>) => (
    <div
      style={{
        position: "absolute",
        width: 28,
        height: 28,
        borderColor: "#34332f",
        borderStyle: "solid",
        borderWidth: 0,
        ...("top" in pos ? { borderTopWidth: 2 } : { borderBottomWidth: 2 }),
        ...("left" in pos ? { borderLeftWidth: 2 } : { borderRightWidth: 2 }),
        ...pos,
      }}
    />
  );
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#eae7dc",
          padding: 48,
        }}
      >
        <div
          style={{
            position: "relative",
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            border: "1px solid #b8b2a4",
            padding: "56px 64px",
            color: "#34332f",
          }}
        >
          {corner({ top: -2, left: -2 })}
          {corner({ top: -2, right: -2 })}
          {corner({ bottom: -2, left: -2 })}
          {corner({ bottom: -2, right: -2 })}
          <div style={{ fontSize: 20, letterSpacing: 6, color: "#8c806d" }}>ARCHIVE No.001 — PORTFOLIO</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 108, letterSpacing: 18, lineHeight: 1 }}>CREATIVE</div>
            <div style={{ fontSize: 108, letterSpacing: 18, lineHeight: 1.05 }}>ARCHIVE</div>
            <div style={{ width: 420, height: 1, background: "#34332f", marginTop: 28 }} />
            <div style={{ fontSize: 30, marginTop: 24, fontStyle: "italic", color: "#77746b" }}>{site.tagline}</div>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 20, letterSpacing: 5, color: "#77746b" }}>
            <span>{site.author.toUpperCase()}</span>
            <span style={{ color: "#4e9994" }}>UNITY · BLENDER · C#</span>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
