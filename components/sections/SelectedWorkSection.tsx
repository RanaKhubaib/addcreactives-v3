"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { caseStudies } from "@/data/case-studies";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function SelectedWorkSection() {
  const prefersReduced = useReducedMotion();

  return (
    <Section id="selected-work" surface="secondary" spacing="regular">
      <div className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <Heading
          eyebrow="Selected Concepts"
          title="Crafted architectures, built to convert."
          description="Explore three illustrative agency concept studies one by one as you scroll—covering headless commerce, B2B growth, and brand identity."
        />
        <Button href="/case-studies" variant="outline" size="md">
          All Concept Work
          <ArrowUpRight className="h-4 w-4" />
        </Button>
      </div>

      {/* One-by-one Vertical Scroll Spotlight Cards */}
      <div className="space-y-8 sm:space-y-12">
        {caseStudies.map((study, idx) => (
          <motion.article
            key={study.slug}
            initial={prefersReduced ? false : { opacity: 0.92, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="group relative overflow-hidden rounded-[28px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 sm:p-8 shadow-[0_24px_60px_-24px_rgba(22,62,115,0.14)]"
          >
            <Link
              href={`/case-studies/${study.slug}`}
              data-cursor="View"
              className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center"
            >
              {/* Left Cover Visual */}
              <div className="lg:col-span-7 relative aspect-[16/10] w-full overflow-hidden rounded-[20px] bg-[#0A0F1C]">
                <Image
                  src={study.coverImage}
                  alt={study.coverAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 720px"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0F1C]/45 via-transparent to-transparent" />

                <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-2">
                  <Badge variant="illustrative">{study.illustrativeLabel}</Badge>
                  <Badge variant="dark" className="bg-[#0A0F1C]/75">
                    {study.category}
                  </Badge>
                </div>
              </div>

              {/* Right Readable Details */}
              <div className="lg:col-span-5 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[#0B4DA2] dark:text-[#85A3D6]">
                      0{idx + 1} · {study.clientLabel}
                    </span>
                    <span className="font-[family-name:var(--font-mono)] text-xs text-[var(--text-muted)]">
                      {study.year}
                    </span>
                  </div>

                  <h3 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight leading-[1.16] text-[var(--text-primary)] group-hover:text-[#0B4DA2] dark:group-hover:text-[#85A3D6] transition-colors">
                    {study.title}
                  </h3>

                  <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                    {study.summary}
                  </p>
                </div>

                {/* Key Deliverables */}
                <ul className="space-y-2 border-y border-[var(--border-subtle)] py-4">
                  {study.deliverables.slice(0, 3).map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--text-primary)]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0B4DA2] dark:text-[#85A3D6]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Tags & CTA */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {study.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-[var(--bg-secondary)] px-3 py-1 text-xs font-medium text-[var(--text-secondary)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B4DA2] dark:text-[#85A3D6]">
                    Explore concept
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </div>
            </Link>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
