import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms governing the use of the ADD Creatives website and agency proposals.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <Section surface="primary" spacing="regular">
      <div className="max-w-3xl">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Terms of Service" }]} />
        <Heading
          as="h1"
          eyebrow="Legal"
          title="Terms of Service"
          description="Last updated: November 2026"
          className="mb-10"
        />

        <div className="space-y-6 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
          <section className="space-y-2">
            <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[var(--text-primary)]">
              1. Website Purpose &amp; Illustrative Materials
            </h2>
            <p>
              This website is operated by {siteConfig.name} ({siteConfig.address.full}). Sample case
              studies labeled &ldquo;Illustrative concept&rdquo; and placeholder metrics are
              demonstrative showcases of design and architectural methodology rather than audited
              past client claims.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[var(--text-primary)]">
              2. Project Proposals &amp; Deliverables
            </h2>
            <p>
              All client engagements, timelines, fee schedules, intellectual property transfers, and
              support terms are governed by a dedicated written Statement of Work signed by both
              ADD Creatives and the client prior to kickoff. Submitting an enquiry or Project
              Planner brief does not create a binding contract until mutually confirmed.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[var(--text-primary)]">
              3. Intellectual Property
            </h2>
            <p>
              All original copy, vector marks, animations, and code on {siteConfig.displayUrl}{" "}
              remain the property of {siteConfig.name} unless explicitly licensed or transferred under
              a client agreement.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[var(--text-primary)]">
              4. Contact
            </h2>
            <p>
              Questions regarding these terms may be sent to{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-semibold text-[#0B4DA2] dark:text-[#85A3D6] underline underline-offset-2"
              >
                {siteConfig.email}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </Section>
  );
}
