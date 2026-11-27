"use client";

import { useState } from "react";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { ToolLogo } from "@/components/ui/ToolLogo";
import { toolsWall, type ToolItem } from "@/data/tools";
import { useSound } from "@/hooks/useSound";
import { cn } from "@/lib/utils";

const CATEGORIES: Array<"All" | ToolItem["category"]> = [
  "All",
  "Web & Cloud",
  "Commerce & CMS",
  "Analytics & Ads",
  "Design & Video",
];

export function ToolsWallSection() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | ToolItem["category"]>("All");
  const [hoveredTool, setHoveredTool] = useState<ToolItem | null>(null);
  const { playClick } = useSound();

  const items =
    selectedCategory === "All"
      ? toolsWall
      : toolsWall.filter((t) => t.category === selectedCategory);

  return (
    <Section id="tech-stack" surface="primary" spacing="regular">
      <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 mb-8">
        <Heading
          eyebrow="Platforms & Software"
          title="Modern tools behind every launch."
          description="Battle-tested frameworks, commerce platforms, analytics suites, and creative software—chosen for stability and long-term speed."
        />

        <div className="flex flex-wrap gap-2 shrink-0">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  playClick();
                  setSelectedCategory(cat);
                }}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer border whitespace-nowrap",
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
      </div>

      {/* Live Hover Tooltip Banner */}
      <div className="mb-6 flex min-h-[44px] items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-2.5 text-xs sm:text-sm">
        {hoveredTool ? (
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-semibold text-[#0B4DA2] dark:text-[#85A3D6]">
              {hoveredTool.name}:
            </span>
            <span className="text-[var(--text-secondary)]">{hoveredTool.description}</span>
          </div>
        ) : (
          <span className="text-[var(--text-muted)]">
            Hover or focus any platform below to inspect how we use it on client projects.
          </span>
        )}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 sm:gap-4">
        {items.map((tool) => (
          <button
            key={tool.name}
            type="button"
            onMouseEnter={() => setHoveredTool(tool)}
            onFocus={() => setHoveredTool(tool)}
            onMouseLeave={() => setHoveredTool(null)}
            className="group relative flex items-center gap-3.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3.5 sm:p-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0B4DA2]/45 hover:shadow-md cursor-default"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] group-hover:scale-105 transition-transform">
              <ToolLogo name={tool.name} className="h-6 w-6" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-[var(--text-primary)]">
                {tool.name}
              </p>
              <p className="truncate text-[11px] text-[var(--text-muted)]">{tool.category}</p>
            </div>
          </button>
        ))}
      </div>
    </Section>
  );
}
