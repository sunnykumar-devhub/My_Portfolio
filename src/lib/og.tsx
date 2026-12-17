import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

// Shared Open Graph card: editorial light layout matching the site.
export function renderOg({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#FAF9F6",
          padding: "72px 80px",
          fontFamily: "sans-serif",
          color: "#171717",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 10,
              background: "#171717",
              color: "#FAF9F6",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 20,
              fontWeight: 600,
            }}
          >
            SK
          </div>
          <div style={{ fontSize: 26, fontWeight: 600 }}>Sunny Kumar</div>
          <div style={{ fontSize: 22, color: "#666666", marginLeft: 8 }}>Frontend Developer (SDE-I)</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 24, color: "#315EFB", marginBottom: 20 }}>{eyebrow}</div>
          <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -3, lineHeight: 1.02, maxWidth: 1000 }}>{title}</div>
          <div style={{ fontSize: 28, color: "#666666", marginTop: 26, maxWidth: 940, lineHeight: 1.35 }}>{subtitle}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid #EAE8E2", paddingTop: 24, fontSize: 22, color: "#666666" }}>
          <div>React.js · Next.js · TypeScript</div>
          <div>Bengaluru, India</div>
        </div>
      </div>
    ),
    ogSize,
  );
}
