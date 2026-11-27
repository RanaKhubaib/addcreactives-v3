import type { Metadata } from "next";
import Image from "next/image";
import { Compass, HeartHandshake, Layers, ShieldCheck } from "lucide-react";
import { TiltSpotlightCard } from "@/components/effects/TiltCard";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ToolsWallSection } from "@/components/sections/ToolsWallSection";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { siteConfig } from "@/data/site-config";
import { teamMembers } from "@/data/team";
import { buildBreadcrumbJsonLd } from "@/lib/json-ld";

export const metadata: Metadata = {
  title: "About Us — Lahore Creative & Digital Agency",
  description:
    "Meet ADD Creatives: a Lahore-based creative and digital agency connecting strategy, design, technology, and marketing.",
  alternates: { canonical: "/about" },
};

const VALUES = [
  {
    icon: Compass,
    title: "Strategy before pixels",
    detail:
      "Every layout, slogan, and ad starts by listening closely to who your customers are and what makes them choose you.",
  },
  {
    icon: Layers,
    title: "Clarity before noise",
    detail:
      "We strip away bloated jargon, confusing menus, and decorative clutter so people act confidently and quickly.",
  },
  {
    icon: HeartHandshake,
    title: "Honest ownership",
    detail:
      "You retain 100% ownership of your code repository, brand vectors, domain, and ad accounts—no agency lock-in.",
  },
  {
    icon: ShieldCheck,
    title: "Craft built to endure",
    detail:
      "Modern Next.js speed, maintainable TypeScript, accessible contrast, and tracking hygiene built right from launch day.",
  },
];

const PRINCIPLES = [
  "Listen deeply during kickoff so revisions stay minimal and focused.",
  "Communicate transparently with clear weekly milestones and direct team access.",
  "Measure success in real enquiries, store checkout completions, and search clarity—never vanity hype.",
  "Build reusable design and code systems your internal team can comfortably evolve.",
];

export default function AboutPage() {
  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Story Hero */}
      <Section surface="secondary" spacing="compact" className="border-b border-[var(--border-subtle)]">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About" }]} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <Heading
              as="h1"
              eyebrow="About ADD Creatives"
              title="Connecting strategy, design, technology & marketing from Lahore."
              description={`${siteConfig.description} From PIA Main Boulevard in Lahore, we partner with growing businesses across Pakistan and around the world.`}
            />

            <blockquote className="mt-8 rounded-[22px] border-l-4 border-[#0B4DA2] bg-[var(--bg-elevated)] p-6 text-base sm:text-lg font-medium leading-relaxed text-[var(--text-primary)] shadow-xs">
              &ldquo;{siteConfig.manifesto}&rdquo;
            </blockquote>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[26px] border border-[var(--border-subtle)] bg-[#0A0F1C] shadow-xl">
              <Image
                src="/images/studio-atmosphere.jpg"
                alt="Illustrative studio architecture concept inspired by ADD Creatives"
                fill
                loading="eager"
                sizes="(max-width: 1024px) 100vw, 520px"
                className="object-cover"
              />
              <div className="absolute bottom-3 left-3">
                <Badge variant="illustrative">Illustrative studio concept</Badge>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Mission & Values */}
      <Section surface="primary" spacing="regular">
        <Heading
          eyebrow="Our Values"
          title="Principles that guide every engagement."
          className="mb-10"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {VALUES.map((val) => {
            const Icon = val.icon;
            return (
              <Card key={val.title} variant="elevated">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E8EFF9] dark:bg-[#1B2E4F] text-[#0B4DA2] dark:text-[#85A3D6]">
                  <Icon className="h-5 w-5" />
                </span>
                <h2 className="mt-5 font-[family-name:var(--font-display)] text-xl font-bold">
                  {val.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {val.detail}
                </p>
              </Card>
            );
          })}
        </div>

        {/* Working Principles */}
        <div className="mt-12 rounded-[28px] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-7 sm:p-10">
          <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.15em] text-[#0B4DA2] dark:text-[#85A3D6]">
            How We Work Together
          </p>
          <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
            {PRINCIPLES.map((item, idx) => (
              <div
                key={item}
                className="flex items-start gap-3.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 text-sm text-[var(--text-primary)]"
              >
                <span className="font-[family-name:var(--font-mono)] text-xs font-bold text-[#0B4DA2] dark:text-[#85A3D6] mt-0.5">
                  0{idx + 1}
                </span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <ProcessSection />
      <ToolsWallSection />

      {/* Placeholder Team Grid (Flag-gated) */}
      {siteConfig.flags.SHOW_TEAM_MEMBERS && (
        <Section surface="secondary" spacing="regular">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <Heading
              eyebrow="Core Disciplines"
              title="Multidisciplinary leadership under one roof."
              description="Placeholder role profiles structured cleanly in /data/team.ts ready for real team portraits and bios."
            />
            <Badge variant="subtle">Placeholder team cards · Replace in /data/team.ts</Badge>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {teamMembers.map((member) => (
              <TiltSpotlightCard key={member.id}>
                <div className="p-6 h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0B4DA2] to-[#163E73] font-[family-name:var(--font-display)] text-lg font-extrabold text-white group-hover:scale-105 transition-transform">
                        {member.initials}
                      </div>
                      <Badge variant="brand">{member.discipline}</Badge>
                    </div>
                    <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[var(--text-primary)]">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#0B4DA2] dark:text-[#85A3D6]">
                      {member.role}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {member.bio}
                    </p>
                  </div>
                </div>
              </TiltSpotlightCard>
            ))}
          </div>
        </Section>
      )}

      <FinalCtaSection />
    </>
  );
}
