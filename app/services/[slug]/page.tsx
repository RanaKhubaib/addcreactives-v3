import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowRight, ArrowUpRight, CheckCircle2, Sparkles } from "lucide-react";
import { DiagonalStripes } from "@/components/effects/DiagonalStripes";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { Accordion } from "@/components/ui/Accordion";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { caseStudies } from "@/data/case-studies";
import { getServiceBySlug, services } from "@/data/services";
import { siteConfig } from "@/data/site-config";
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildServiceJsonLd } from "@/lib/json-ld";

export async function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return {
    title: `${service.title} — Lahore Digital Agency`,
    description: service.heroDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.title} | ${siteConfig.name}`,
      description: service.tagline,
    },
  };
}

export default function ServiceDetailPage({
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
      <ServiceDetailContent params={params} />
    </Suspense>
  );
}

async function ServiceDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const relatedWork = caseStudies.filter((cs) =>
    service.relatedCaseStudySlugs.includes(cs.slug)
  );

  const serviceJsonLd = buildServiceJsonLd(service);
  const faqJsonLd = buildFaqJsonLd(service.faqs);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: service.title, path: `/services/${service.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([serviceJsonLd, faqJsonLd, breadcrumbJsonLd]),
        }}
      />

      {/* Service Hero */}
      <Section
        surface="secondary"
        spacing="regular"
        className="relative border-b border-[var(--border-subtle)]"
      >
        <DiagonalStripes
          variant="accent"
          className="absolute top-0 right-0 h-56 w-56 rounded-bl-[120px] opacity-60"
        />

        <div className="relative z-10 max-w-4xl">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Services", href: "/services" },
              { label: service.title },
            ]}
          />

          <div className="mb-4 flex flex-wrap items-center gap-2.5">
            <Badge variant="brand">
              {service.number} · {service.categoryLabel}
            </Badge>
            <Badge variant="subtle">Lahore &amp; Global Delivery</Badge>
          </div>

          <h1 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.03em] leading-[1.03] text-[var(--text-primary)]">
            {service.title}
          </h1>

          <p className="mt-4 text-xl sm:text-2xl font-semibold text-[#0B4DA2] dark:text-[#85A3D6]">
            {service.tagline}
          </p>

          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[var(--text-secondary)] max-w-3xl">
            {service.heroDescription}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button
              href={`/contact?services=${encodeURIComponent(service.title)}`}
              variant="primary"
              size="lg"
              magnetic
            >
              Start {service.shortTitle} Project
              <ArrowUpRight className="h-4 w-4" />
            </Button>
            <Button href={siteConfig.whatsappUrl} external variant="outline" size="lg">
              Discuss on WhatsApp
            </Button>
          </div>
        </div>
      </Section>

      {/* What's Included */}
      <Section surface="primary" spacing="regular">
        <Heading
          eyebrow="Deliverables"
          title="What is included."
          description="Practical, clearly scoped outputs—never padded agency fluff."
          className="mb-10"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {service.whatsIncluded.map((item, idx) => (
            <Card key={item.title} variant="elevated">
              <div className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8EFF9] dark:bg-[#1B2E4F] font-[family-name:var(--font-mono)] text-xs font-bold text-[#0B4DA2] dark:text-[#85A3D6]">
                  0{idx + 1}
                </span>
                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                    {item.detail}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* Benefits */}
      <Section surface="secondary" spacing="regular">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <Heading
              eyebrow="Commercial Outcomes"
              title="Why brands choose this approach."
              description="Every technical and visual choice ties back to user clarity and measurable ROI."
            />
          </div>
          <div className="lg:col-span-7 space-y-4">
            {service.benefits.map((b) => (
              <div
                key={b.title}
                className="flex items-start gap-4 rounded-[22px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6"
              >
                <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#0B4DA2] dark:text-[#85A3D6]" />
                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-lg font-bold">
                    {b.title}
                  </h3>
                  <p className="mt-1.5 text-sm sm:text-base text-[var(--text-secondary)]">
                    {b.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* How We Do It */}
      <Section surface="primary" spacing="regular">
        <Heading
          eyebrow="Workflow"
          title="How we execute step by step."
          className="mb-10"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {service.howWeDoIt.map((step, idx) => (
            <Card key={step.title} variant="tinted" padding="md">
              <span className="font-[family-name:var(--font-mono)] text-xs font-bold text-[#0B4DA2] dark:text-[#85A3D6]">
                STEP 0{idx + 1}
              </span>
              <h3 className="mt-3 font-[family-name:var(--font-display)] text-xl font-bold">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {step.description}
              </p>
            </Card>
          ))}
        </div>

        {/* Tools Used */}
        <div className="mt-12 rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 text-sm font-semibold">
            <Sparkles className="h-4 w-4 text-[#0B4DA2] dark:text-[#85A3D6]" />
            <span>Tools &amp; Platforms Used:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {service.tools.map((tool) => (
              <Badge key={tool} variant="brand">
                {tool}
              </Badge>
            ))}
          </div>
        </div>
      </Section>

      {/* Related Concept Work */}
      {relatedWork.length > 0 && (
        <Section surface="secondary" spacing="regular">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <Heading eyebrow="Related Concepts" title="See how this looks in practice." />
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B4DA2] dark:text-[#85A3D6]"
            >
              View all concepts <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {relatedWork.map((cs, idx) => (
              <Link
                key={cs.slug}
                href={`/case-studies/${cs.slug}`}
                className="group overflow-hidden rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 hover:-translate-y-1 transition-transform"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[16px]">
                  <Image
                    src={cs.coverImage}
                    alt={cs.coverAlt}
                    fill
                    loading={idx === 0 ? "eager" : "lazy"}
                    sizes="(max-width: 768px) 100vw, 560px"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3">
                    <Badge variant="illustrative">{cs.illustrativeLabel}</Badge>
                  </div>
                </div>
                <h3 className="mt-4 font-[family-name:var(--font-display)] text-xl font-bold group-hover:text-[#0B4DA2] dark:group-hover:text-[#85A3D6]">
                  {cs.title}
                </h3>
                <p className="mt-1.5 text-sm text-[var(--text-secondary)]">{cs.summary}</p>
              </Link>
            ))}
          </div>
        </Section>
      )}

      {/* Service FAQ */}
      <Section surface="primary" spacing="regular">
        <div className="max-w-3xl mx-auto">
          <Heading
            align="center"
            eyebrow="Service FAQ"
            title={`Common questions about ${service.shortTitle}`}
            className="mb-8"
          />
          <Accordion items={service.faqs} />
        </div>
      </Section>

      <FinalCtaSection />
    </>
  );
}
