import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { BlogExplorer } from "@/components/sections/BlogExplorer";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { getAllBlogPosts } from "@/lib/blog";
import { buildBreadcrumbJsonLd } from "@/lib/json-ld";

export const metadata: Metadata = {
  title: "Blog & Practical Digital Guides",
  description:
    "Actionable insights from ADD Creatives on high-converting agency websites, digital marketing mixes, brand systems, ecommerce UX, and local SEO in Pakistan.",
  alternates: { canonical: "/blog" },
};

export default async function BlogIndexPage() {
  const posts = await getAllBlogPosts();
  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <Section surface="secondary" spacing="compact" className="border-b border-[var(--border-subtle)]">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Blog" }]} />
        <Heading
          as="h1"
          eyebrow="Journal & Playbooks"
          title="Clear writing on web, brands & measurable growth."
          description="Practical guides built from hands-on client challenges—never surface-level keyword filler."
        />
      </Section>

      <Section surface="primary" spacing="regular">
        <BlogExplorer posts={posts} />
      </Section>

      <FinalCtaSection />
    </>
  );
}
