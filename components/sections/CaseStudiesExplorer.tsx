"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { TiltSpotlightCard } from "@/components/effects/TiltCard";
import { Badge } from "@/components/ui/Badge";
import { caseStudies, type CaseStudy } from "@/data/case-studies";
import { useSound } from "@/hooks/useSound";
import { cn } from "@/lib/utils";

const CATEGORIES: Array<"All" | CaseStudy["category"]> = [
  "All",
  "Ecommerce",
  "Web & Growth",
  "Branding",
];

export function CaseStudiesExplorer() {
  const [filter, setFilter] = useState<"All" | CaseStudy["category"]>("All");
  const { playClick } = useSound();

  const items =
    filter === "All" ? caseStudies : caseStudies.filter((c) => c.category === filter);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  playClick();
                  setFilter(cat);
                }}
                className={cn(
                  "rounded-full border px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer",
                  active
                    ? "border-[#0B4DA2] bg-[#0B4DA2] text-white"
                    : "border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <Badge variant="subtle">All samples marked as Illustrative concepts</Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((study) => (
          <TiltSpotlightCard key={study.slug}>
            <Link
              href={`/case-studies/${study.slug}`}
              data-cursor="View"
              className="flex h-full flex-col justify-between p-5"
            >
              <div>
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[18px] bg-[#0A0F1C]">
                  <Image
                    src={study.coverImage}
                    alt={study.coverAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 420px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 flex gap-2">
                    <Badge variant="illustrative">{study.illustrativeLabel}</Badge>
                  </div>
                </div>

                <div className="mt-5 space-y-2">
                  <span className="font-[family-name:var(--font-mono)] text-xs text-[#0B4DA2] dark:text-[#85A3D6]">
                    {study.category} · {study.year}
                  </span>
                  <h2 className="font-[family-name:var(--font-display)] text-xl font-bold tracking-tight text-[var(--text-primary)] group-hover:text-[#0B4DA2] dark:group-hover:text-[#85A3D6] transition-colors">
                    {study.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {study.summary}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4 text-xs font-semibold text-[#0B4DA2] dark:text-[#85A3D6]">
                <span>Explore concept breakdown</span>
                <ArrowUpRight className="h-4 w-4" />
              </div>
            </Link>
          </TiltSpotlightCard>
        ))}
      </div>
    </div>
  );
}
