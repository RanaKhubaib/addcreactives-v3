import type { Metadata } from "next";
import { DiagonalStripes } from "@/components/effects/DiagonalStripes";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesBentoSection } from "@/components/sections/ServicesBentoSection";
import { BelowFoldSections } from "@/components/sections/BelowFoldSections";
import { homeFaqs } from "@/data/faq";
import { siteConfig } from "@/data/site-config";
import { getAllBlogPosts } from "@/lib/blog";
import { buildFaqJsonLd } from "@/lib/json-ld";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
  title: `${siteConfig.name} — ${siteConfig.tagline}`,
  description: siteConfig.description,
};

export default async function HomePage() {
  const posts = await getAllBlogPosts();
  const faqSchema = buildFaqJsonLd(homeFaqs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* 2. Hero */}
      <HeroSection />

      <DiagonalStripes variant="divider" />

      {/* 3. Services Bento Grid */}
      <ServicesBentoSection />

      {/* 5–15. Below-fold sections load only when scrolled near. */}
      <BelowFoldSections posts={posts} />
    </>
  );
}
