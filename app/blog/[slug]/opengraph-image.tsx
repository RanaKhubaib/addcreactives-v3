import { ImageResponse } from "next/og";
import { getAllBlogPosts, getBlogPostBySlug } from "@/lib/blog";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export async function generateStaticParams() {
  const posts = await getAllBlogPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export default async function BlogOgImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  const metaText = `${post?.category || "Insights"} · ${post?.readingTimeText || "4 min read"}`;
  const titleText = post?.title || "ADD Creatives Insights";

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
          background: "linear-gradient(135deg, #163E73 0%, #0A0F1C 100%)",
          color: "#FFFFFF",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", fontSize: "26px", fontWeight: 800 }}>
            <span style={{ color: "#85A3D6", marginRight: "8px" }}>ADD</span>
            <span>CREATIVES JOURNAL</span>
          </div>
          <div style={{ display: "flex", fontSize: "20px", color: "#85A3D6" }}>{metaText}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "980px" }}>
          <div
            style={{
              display: "flex",
              fontSize: "56px",
              fontWeight: 800,
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
            }}
          >
            {titleText}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.18)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#B8C7E0",
          }}
        >
          <span>www.addcreatives.com/blog</span>
          <span>Lahore Studio</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
