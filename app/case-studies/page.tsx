import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { CaseStudiesExplorer } from "@/components/sections/CaseStudiesExplorer";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { buildBreadcrumbJsonLd } from "@/lib/json-ld";

export const metadata: Metadata = {
  title: "Illustrative Case Study Concepts",
  description:
    "Explore illustrative architectural, ecommerce, SaaS, and branding concepts designed by ADD Creatives. Structured to showcase our craft and strategy approach.",
  alternates: { canonical: "/case-studies" },
};

export default function CaseStudiesPage() {
  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Case Studies", path: "/case-studies" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <Section surface="secondary" spacing="compact" className="border-b border-[var(--border-subtle)]">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Case Studies" }]} />
        <Heading
          as="h1"
          eyebrow="Selected Work & Concepts"
          title="Concept studies engineered for clarity & conversion."
          description="Every sample below is clearly labeled as an Illustrative concept showcasing our design, architecture, and growth workflow without invented client claims."
        />
      </Section>

      <Section surface="primary" spacing="regular">
        <CaseStudiesExplorer />
      </Section>

      <FinalCtaSection />
    </>
  );
}
