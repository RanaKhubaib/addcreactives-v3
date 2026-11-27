import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How ADD Creatives collects, stores, and protects contact enquiry and analytics data.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <Section surface="primary" spacing="regular">
      <div className="max-w-3xl">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]} />
        <Heading
          as="h1"
          eyebrow="Legal"
          title="Privacy Policy"
          description="Last updated: November 2026"
          className="mb-10"
        />

        <div className="space-y-6 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
          <section className="space-y-2">
            <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[var(--text-primary)]">
              1. Information We Collect
            </h2>
            <p>
              When you submit a project enquiry, use our Project Planner, request a free Website
              &amp; SEO Audit, or subscribe to our newsletter, we collect the contact details you
              voluntarily enter (such as your name, email address, phone/WhatsApp number, company
              name, website URL, and project notes), along with page source and optional UTM
              parameters.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[var(--text-primary)]">
              2. How We Use &amp; Store Your Data
            </h2>
            <p>
              Submitted enquiries are transmitted securely to our studio team via encrypted SMTP
              email and logged in our private cloud database (Google Firebase Firestore) strictly so
              we can respond to your request, send requested audits, or share project proposals. We
              never sell, rent, or trade your personal details to third parties.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[var(--text-primary)]">
              3. Cookies &amp; Optional Analytics
            </h2>
            <p>
              Essential browser preferences (such as dark/light theme choice and preloader session
              state) are stored locally. Optional measurement tools (Google Analytics 4 and Meta
              Pixel) are loaded only if you explicitly choose &ldquo;Accept analytics&rdquo; inside
              our cookie banner.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[var(--text-primary)]">
              4. Data Deletion &amp; Contact
            </h2>
            <p>
              You may request access to, correction of, or removal of your contact submission data at
              any time by emailing{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-semibold text-[#0B4DA2] dark:text-[#85A3D6] underline underline-offset-2"
              >
                {siteConfig.email}
              </a>{" "}
              or contacting us at {siteConfig.address.full}.
            </p>
          </section>
        </div>
      </div>
    </Section>
  );
}
