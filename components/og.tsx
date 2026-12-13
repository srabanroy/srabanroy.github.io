import { ImageResponse } from "next/og";

// Shared link-preview card (1200×630) used when pages are shared on LinkedIn and elsewhere.
export const ogSize = { width: 1200, height: 630 };

export function ogCard({ kicker, title, footer }: { kicker: string; title: string; footer: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#131209",
          color: "#F2F0EA",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 26, color: "#A9A69C", fontFamily: "monospace" }}>
          <div style={{ width: 14, height: 14, borderRadius: 999, background: "#FF6B3D" }} />
          {kicker}
        </div>
        <div style={{ display: "flex", fontSize: title.length > 60 ? 58 : 70, lineHeight: 1.1, letterSpacing: -1, maxWidth: 1000 }}>{title}</div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", fontSize: 28 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <span style={{ color: "#F2F0EA" }}>Sraban Roy</span>
            <span style={{ color: "#A9A69C", fontSize: 24, fontFamily: "monospace" }}>{footer}</span>
          </div>
          <svg width="260" height="70" viewBox="0 0 260 70">
            <path d="M0 60 C 60 40 120 50 170 36 S 230 20 250 14" fill="none" stroke="#FF6B3D" strokeWidth="4" strokeLinecap="round" strokeDasharray="0.1 14" />
            <circle cx="250" cy="14" r="7" fill="#FF6B3D" />
          </svg>
        </div>
      </div>
    ),
    ogSize,
  );
}
