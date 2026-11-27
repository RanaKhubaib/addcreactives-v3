import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { Badge } from "@/components/ui/Badge";
import { BeforeAfterSlider } from "@/components/ui/BeforeAfterSlider";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { caseStudies, getCaseStudyBySlug } from "@/data/case-studies";
import { buildBreadcrumbJsonLd } from "@/lib/json-ld";

export async function generateStaticParams() {
  return caseStudies.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) return {};

  return {
    title: `${study.title} (${study.illustrativeLabel})`,
    description: study.summary,
    alternates: { canonical: `/case-studies/${study.slug}` },
  };
}

export default function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <Section surface="secondary" spacing="regular">
          <div className="h-96 rounded-[24px] bg-[var(--bg-elevated)] animate-pulse" />
        </Section>
      }
    >
      <CaseStudyDetailContent params={params} />
    </Suspense>
  );
}

async function CaseStudyDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) notFound();

  const currentIdx = caseStudies.findIndex((item) => item.slug === study.slug);
  const nextStudy = caseStudies[(currentIdx + 1) % caseStudies.length];

  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Case Studies", path: "/case-studies" },
    { name: study.title, path: `/case-studies/${study.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Hero */}
      <Section surface="secondary" spacing="compact" className="border-b border-[var(--border-subtle)]">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Case Studies", href: "/case-studies" },
            { label: study.title },
          ]}
        />

        <div className="flex flex-wrap items-center gap-2.5 mb-4">
          <Badge variant="illustrative">{study.illustrativeLabel}</Badge>
          <Badge variant="brand">{study.category}</Badge>
          <Badge variant="subtle">{study.year}</Badge>
        </div>

        <h1 className="font-[family-name:var(--font-display)] text-3xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-[-0.03em] leading-[1.05] max-w-4xl">
          {study.title}
        </h1>

        <p className="mt-4 max-w-3xl text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]">
          {study.summary}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {study.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-1 text-xs font-medium"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="relative mt-10 aspect-[16/9] w-full overflow-hidden rounded-[28px] border border-[var(--border-subtle)] bg-[#0A0F1C] shadow-2xl">
          <Image
            src={study.coverImage}
            alt={study.coverAlt}
            fill
            loading="eager"
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover"
          />
          <div className="absolute bottom-4 left-4">
            <Badge variant="illustrative">{study.illustrativeLabel} · {study.clientLabel}</Badge>
          </div>
        </div>
      </Section>

      {/* Challenge, Approach & Deliverables */}
      <Section surface="primary" spacing="regular">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-10">
            <div>
              <Heading eyebrow="01 / Challenge" title="The friction to solve." />
              <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
                {study.challenge}
              </p>
            </div>

            <div>
              <Heading eyebrow="02 / Approach" title="Architecture & execution." />
              <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
                {study.approach}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <Card variant="tinted" padding="lg">
              <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.14em] text-[#0B4DA2] dark:text-[#85A3D6]">
                Concept Deliverables
              </p>
              <ul className="mt-5 space-y-3.5">
                {study.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[var(--text-primary)]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0B4DA2] dark:text-[#85A3D6]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-7 pt-5 border-t border-[var(--border-subtle)]">
                <Button href="/contact" variant="primary" size="md" className="w-full">
                  Build something similar
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </Section>

      {/* Target Outcomes (No invented verified ROI metrics) */}
      <Section surface="secondary" spacing="regular">
        <Heading
          eyebrow="03 / Design Objectives"
          title="Target outcomes (Illustrative concept)."
          description="Focused product goals guiding every UX and engineering choice in this concept."
          className="mb-8"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {study.outcomes.map((item) => (
            <Card key={item.label} variant="elevated">
              <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-wider text-[#0B4DA2] dark:text-[#85A3D6]">
                {item.label}
              </p>
              <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[var(--text-primary)]">
                {item.detail}
              </p>
            </Card>
          ))}
        </div>
      </Section>

      {/* Interactive Before / After Slider + Gallery */}
      <Section surface="primary" spacing="regular">
        {study.beforeImage && study.afterImage && (
          <div className="mb-14">
            <Heading
              eyebrow="Interactive Comparison"
              title="Drag to inspect Before & After."
              description="Slide across to compare a dated boxy template layout against the redesigned architectural concept."
              className="mb-6"
            />
            <BeforeAfterSlider
              beforeSrc={study.beforeImage}
              afterSrc={study.afterImage}
              beforeLabel={study.beforeLabel}
              afterLabel={study.afterLabel}
              alt={study.title}
            />
          </div>
        )}

        <Heading eyebrow="04 / Visual Gallery" title="Concept frames." className="mb-6" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {study.galleryImages.map((img) => (
            <figure
              key={img.caption}
              className="overflow-hidden rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-secondary)]"
            >
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 600px"
                  className="object-cover"
                />
              </div>
              <figcaption className="px-5 py-3.5 text-xs text-[var(--text-secondary)]">
                {img.caption}
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Next Project */}
        <div className="mt-16 rounded-[28px] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-7 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <span className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-widest text-[var(--text-muted)]">
              Next Concept Study
            </span>
            <h3 className="mt-1 font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold">
              {nextStudy.title}
            </h3>
          </div>
          <Link
            href={`/case-studies/${nextStudy.slug}`}
            className="inline-flex h-12 items-center gap-2 rounded-full bg-[#0B4DA2] px-6 text-sm font-semibold text-white hover:bg-[#163E73] transition-colors shrink-0"
          >
            Open next concept
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Section>

      <FinalCtaSection />
    </>
  );
}
