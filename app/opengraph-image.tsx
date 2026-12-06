import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site-config";

// Site-wide link-preview image (US-50). Teal on white, no gradients.
export const alt = `${siteConfig.name}: ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const TOOTH =
  "M12 3c-2.1 0-3.6 1.1-4.6 1.1-1.2 0-2.4-.6-3.4-.1C2.6 4.6 2 6.1 2 8c0 3.4 1.3 7 2.6 9.4.8 1.5 1.6 2.6 2.6 2.6.9 0 1.2-.7 1.6-2.1.4-1.5.7-3.1 1.6-3.1s1.2 1.6 1.6 3.1c.4 1.4.7 2.1 1.6 2.1 1 0 1.8-1.1 2.6-2.6C17.7 15 19 11.4 19 8c0-1.9-.6-3.4-2-4-1-.5-2.2.1-3.4.1C12.6 4.1 12 3 12 3Z";

export default function Image() {
  const host = new URL(siteConfig.url).host;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#FFFFFF",
          padding: "72px 80px",
          borderLeft: "24px solid #167D80",
          color: "#121A1D",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="72" height="72" viewBox="0 0 24 24" fill="none">
            <path d={TOOTH} stroke="#167D80" strokeWidth="1.6" strokeLinejoin="round" />
          </svg>
          <div style={{ fontSize: 44, fontWeight: 700, letterSpacing: "-0.02em" }}>{siteConfig.name}</div>
        </div>
        <div style={{ display: "flex", fontSize: 64, fontWeight: 700, lineHeight: 1.12, letterSpacing: "-0.02em", maxWidth: 940 }}>
          {siteConfig.tagline}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 28, color: "#5F747B" }}>
          <div style={{ display: "flex" }}>Request an appointment online</div>
          <div style={{ display: "flex", color: "#167D80", fontWeight: 600 }}>{host}</div>
        </div>
      </div>
    ),
    size,
  );
}
