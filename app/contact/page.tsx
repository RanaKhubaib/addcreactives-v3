import type { Metadata } from "next";
import { Suspense } from "react";
import { Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ContactForm } from "@/components/sections/ContactForm";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { siteConfig } from "@/data/site-config";
import { buildBreadcrumbJsonLd } from "@/lib/json-ld";

export const metadata: Metadata = {
  title: "Contact — Start a Project in Lahore or Remotely",
  description:
    "Reach out to ADD Creatives on PIA Main Boulevard, Lahore. Book a discovery call, message on WhatsApp (+92 322 4687045), or send your project brief.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <Section surface="secondary" spacing="compact" className="border-b border-[var(--border-subtle)]">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
        <Heading
          as="h1"
          eyebrow="Start a Conversation"
          title="Tell us what you want to build or scale."
          description="Share a quick brief below, jump straight onto WhatsApp, or visit our studio on PIA Main Boulevard, Lahore."
        />
      </Section>

      <Section surface="primary" spacing="regular">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Contact Form (wrapped in Suspense for Next 16 useSearchParams compliance) */}
          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="h-[540px] rounded-[28px] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] animate-pulse" />
              }
            >
              <ContactForm />
            </Suspense>
          </div>

          {/* Lahore Office & Direct Channels */}
          <div className="lg:col-span-5 space-y-5">
            <Card variant="dark" padding="lg">
              <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.15em] text-[#85A3D6]">
                Direct Channels
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold">
                Prefer a faster chat?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#B8C7E0]">
                Message us directly on WhatsApp or call our studio line during Lahore working hours.
              </p>

              <div className="mt-6 space-y-3 text-sm">
                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-white/15 bg-white/10 px-4 py-3.5 hover:bg-white/15 transition-colors"
                >
                  <span className="flex items-center gap-3">
                    <MessageCircle className="h-5 w-5 text-[#85A3D6]" />
                    <span>
                      <strong className="block">WhatsApp Direct</strong>
                      <span className="text-xs text-[#B8C7E0]">{siteConfig.whatsappNumber}</span>
                    </span>
                  </span>
                  <ExternalLink className="h-4 w-4 text-[#85A3D6]" />
                </a>

                <a
                  href={siteConfig.phoneHref}
                  className="flex items-center justify-between rounded-2xl border border-white/15 bg-white/5 px-4 py-3.5 hover:bg-white/10 transition-colors"
                >
                  <span className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-[#85A3D6]" />
                    <span>
                      <strong className="block">Studio Phone</strong>
                      <span className="text-xs text-[#B8C7E0]">{siteConfig.phone}</span>
                    </span>
                  </span>
                </a>

                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center justify-between rounded-2xl border border-white/15 bg-white/5 px-4 py-3.5 hover:bg-white/10 transition-colors"
                >
                  <span className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-[#85A3D6]" />
                    <span>
                      <strong className="block">Email</strong>
                      <span className="text-xs text-[#B8C7E0]">{siteConfig.email}</span>
                    </span>
                  </span>
                </a>
              </div>
            </Card>

            {/* Studio Location & Working Hours */}
            <Card variant="tinted" padding="lg">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#0B4DA2] dark:text-[#85A3D6]" />
                  <div>
                    <h3 className="font-[family-name:var(--font-display)] text-lg font-bold">
                      Lahore Office
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {siteConfig.address.full}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-1 h-5 w-5 shrink-0 text-[#0B4DA2] dark:text-[#85A3D6]" />
                  <div>
                    <h3 className="font-[family-name:var(--font-display)] text-base font-bold">
                      Working Hours
                    </h3>
                    <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
                      {siteConfig.workingHours}
                    </p>
                  </div>
                </div>

                {/* Stylized Architectural Map Card (Zero third-party cookie trackers until user opens Maps) */}
                <div className="relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#0A0F1C] p-5 text-white">
                  <div className="pointer-events-none absolute inset-0 bg-diagonal-stripes-light opacity-40" />
                  <div className="relative z-10 space-y-3">
                    <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-[#85A3D6]">
                      PIA Housing Scheme · Lahore 54000
                    </p>
                    <p className="text-sm text-[#B8C7E0]">
                      Easy access off PIA Main Boulevard. Book an in-person studio coffee chat or
                      video discovery call.
                    </p>
                    <Button href={siteConfig.address.mapUrl} external variant="primary" size="sm">
                      Open in Google Maps
                      <ExternalLink className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </Section>
    </>
  );
}
