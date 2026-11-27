"use client";

import dynamic from "next/dynamic";
import { LazySection } from "./LazySection";
import type { BlogPostMeta } from "@/lib/blog";

// Below-fold homepage sections: loaded only when scrolled near, so their
// JavaScript (GSAP, planner/audit forms, carousels) stays out of first load.
const ManifestoSection = dynamic(
  () => import("./ManifestoSection").then((m) => ({ default: m.ManifestoSection })),
  { ssr: false, loading: () => null }
);
const SelectedWorkSection = dynamic(
  () => import("./SelectedWorkSection").then((m) => ({ default: m.SelectedWorkSection })),
  { ssr: false, loading: () => null }
);
const ProcessSection = dynamic(
  () => import("./ProcessSection").then((m) => ({ default: m.ProcessSection })),
  { ssr: false, loading: () => null }
);
const ResultsSection = dynamic(
  () => import("./ResultsSection").then((m) => ({ default: m.ResultsSection })),
  { ssr: false, loading: () => null }
);
const ToolsWallSection = dynamic(
  () => import("./ToolsWallSection").then((m) => ({ default: m.ToolsWallSection })),
  { ssr: false, loading: () => null }
);
const ProjectPlannerSection = dynamic(
  () => import("./ProjectPlannerSection").then((m) => ({ default: m.ProjectPlannerSection })),
  { ssr: false, loading: () => null }
);
const AuditMagnetSection = dynamic(
  () => import("./AuditMagnetSection").then((m) => ({ default: m.AuditMagnetSection })),
  { ssr: false, loading: () => null }
);
const TestimonialsSection = dynamic(
  () => import("./TestimonialsSection").then((m) => ({ default: m.TestimonialsSection })),
  { ssr: false, loading: () => null }
);
const BlogPreviewSection = dynamic(
  () => import("./BlogPreviewSection").then((m) => ({ default: m.BlogPreviewSection })),
  { ssr: false, loading: () => null }
);
const FaqSection = dynamic(
  () => import("./FaqSection").then((m) => ({ default: m.FaqSection })),
  { ssr: false, loading: () => null }
);
const FinalCtaSection = dynamic(
  () => import("./FinalCtaSection").then((m) => ({ default: m.FinalCtaSection })),
  { ssr: false, loading: () => null }
);

export function BelowFoldSections({ posts }: { posts: BlogPostMeta[] }) {
  return (
    <>
      {/* 5. Pinned Manifesto (GSAP pin — lazy so GSAP stays out of first load) */}
      <LazySection>
        <ManifestoSection />
      </LazySection>

      {/* 6. Selected Work */}
      <LazySection>
        <SelectedWorkSection />
      </LazySection>

      {/* 7. Sticky Process Flow */}
      <LazySection>
        <ProcessSection />
      </LazySection>

      {/* 8. Results & Numbers (Flag-gated) */}
      <LazySection>
        <ResultsSection />
      </LazySection>

      {/* 9. Tech & Tools Wall */}
      <LazySection>
        <ToolsWallSection />
      </LazySection>

      {/* 10. Interactive Project Planner */}
      <LazySection>
        <ProjectPlannerSection />
      </LazySection>

      {/* 11. Free Website & SEO Audit */}
      <LazySection>
        <AuditMagnetSection />
      </LazySection>

      {/* 12. Testimonials Carousel (Flag-gated) */}
      <LazySection>
        <TestimonialsSection />
      </LazySection>

      {/* 13. Blog Preview */}
      <LazySection>
        <BlogPreviewSection posts={posts} />
      </LazySection>

      {/* 14. FAQ + WhatsApp Card */}
      <LazySection>
        <FaqSection />
      </LazySection>

      {/* 15. Final CTA */}
      <LazySection>
        <FinalCtaSection />
      </LazySection>
    </>
  );
}
