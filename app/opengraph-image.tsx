import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site-config";

export const alt = `${siteConfig.name} — ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(135deg, #0A0F1C 0%, #163E73 100%)",
          color: "#FFFFFF",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "24px",
              border: "3px solid #5B7FC0",
              background: "#0B4DA2",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "18px",
              fontWeight: 800,
            }}
          >
            A
          </div>
          <div style={{ display: "flex", fontSize: "28px", fontWeight: 800, letterSpacing: "-0.03em" }}>
            <span style={{ color: "#85A3D6", marginRight: "8px" }}>ADD</span>
            <span>CREATIVES</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "960px" }}>
          <div
            style={{
              display: "flex",
              fontSize: "64px",
              fontWeight: 800,
              lineHeight: 1.02,
              letterSpacing: "-0.03em",
            }}
          >
            Digital Solutions That Drive Growth
          </div>
          <div style={{ display: "flex", fontSize: "26px", color: "#B8C7E0", lineHeight: 1.35 }}>
            Lahore-based creative &amp; digital agency · Web · Ecommerce · SEO · Branding · Ads
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.18)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#85A3D6",
          }}
        >
          <span>www.addcreatives.com</span>
          <span>Lahore, Pakistan · +92 322 4687045</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
