import { ImageResponse } from "next/og";
import { getServiceBySlug, services } from "@/data/services";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export default async function ServiceOgImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  const badgeText = `Service ${service?.number || "01"} · ${service?.categoryLabel || "Digital"}`;
  const titleText = service?.title || "Digital Solutions";
  const taglineText = service?.tagline || "Strategy before pixels, built for growth.";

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
          background: "linear-gradient(135deg, #0A0F1C 0%, #0B4DA2 100%)",
          color: "#FFFFFF",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", fontSize: "26px", fontWeight: 800 }}>
            <span style={{ color: "#85A3D6", marginRight: "8px" }}>ADD</span>
            <span>CREATIVES</span>
          </div>
          <div style={{ display: "flex", fontSize: "20px", color: "#85A3D6" }}>{badgeText}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "960px" }}>
          <div
            style={{
              display: "flex",
              fontSize: "62px",
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: "-0.03em",
            }}
          >
            {titleText}
          </div>
          <div style={{ display: "flex", fontSize: "26px", color: "#E6EEF9", lineHeight: 1.35 }}>
            {taglineText}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.2)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#B8C7E0",
          }}
        >
          <span>www.addcreatives.com/services</span>
          <span>Lahore, Pakistan</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
