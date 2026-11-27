import type { Metadata } from "next";
import { DiagonalStripes } from "@/components/effects/DiagonalStripes";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ServicesBentoSection } from "@/components/sections/ServicesBentoSection";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { siteConfig } from "@/data/site-config";
import { buildBreadcrumbJsonLd } from "@/lib/json-ld";

export const metadata: Metadata = {
  title: "Services — Web, Ecommerce, SEO, Branding & Performance Marketing",
  description:
    "Explore ADD Creatives' seven digital disciplines: Web Design & Development, Ecommerce, SEO, Social Media, Performance Ads, Branding, and Content & Video.",
  alternates: { canonical: "/services" },
};

export default function ServicesOverviewPage() {
  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <Section surface="secondary" spacing="compact" className="border-b border-[var(--border-subtle)]">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Services" }]} />
        <Heading
          as="h1"
          eyebrow="Our Capabilities"
          title="Seven focused services built to work as one connected system."
          description={`${siteConfig.description} Pick a single specialized sprint or combine engineering, brand design, and acquisition under one coordinated team.`}
        />
      </Section>

      <ServicesBentoSection showHeader={false} />
      <DiagonalStripes variant="divider" />
      <ProcessSection />
      <FinalCtaSection />
    </>
  );
}
