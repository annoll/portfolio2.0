import { ImageResponse } from "next/og";
import { siteConfig } from "@/app/data/siteConfig";

export const alt = `${siteConfig.name} - ${siteConfig.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#0a0a0a",
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.14) 2px, transparent 2px)",
          backgroundSize: "40px 40px",
          color: "#fafafa",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            alignSelf: "flex-start",
            gap: 14,
            padding: "12px 24px",
            borderRadius: 999,
            border: "1px solid #262626",
            background: "#111111",
            color: "#34d399",
            fontSize: 28,
          }}
        >
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 999,
              background: "#34d399",
            }}
          />
          Open to Entry-Level & Freelance Roles
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 40,
            fontSize: 148,
            fontWeight: 700,
            letterSpacing: -4,
          }}
        >
          {siteConfig.name}
        </div>
        <div style={{ display: "flex", fontSize: 52, color: "#a3a3a3" }}>
          {siteConfig.role}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 56,
            fontSize: 32,
            color: "#737373",
          }}
        >
          {siteConfig.location} · React Native · Next.js · TypeScript
        </div>
      </div>
    ),
    { ...size },
  );
}
