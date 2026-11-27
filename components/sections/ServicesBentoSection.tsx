"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Clapperboard,
  Code2,
  Palette,
  SearchCheck,
  Share2,
  ShoppingBag,
  TrendingUp,
} from "lucide-react";
import { Reveal } from "@/components/effects/Reveal";
import { TiltSpotlightCard } from "@/components/effects/TiltCard";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { services, type ServiceCategory, type ServiceItem } from "@/data/services";
import { useSound } from "@/hooks/useSound";
import { cn } from "@/lib/utils";

const iconMap: Record<ServiceItem["iconName"], typeof Code2> = {
  Code2,
  ShoppingBag,
  SearchCheck,
  Share2,
  TrendingUp,
  Palette,
  Clapperboard,
};

const FILTERS: Array<{ id: "all" | ServiceCategory; label: string }> = [
  { id: "all", label: "All Services (7)" },
  { id: "build", label: "Build" },
  { id: "grow", label: "Grow" },
  { id: "brand", label: "Brand" },
];

export function ServicesBentoSection({ showHeader = true }: { showHeader?: boolean }) {
  const [activeFilter, setActiveFilter] = useState<"all" | ServiceCategory>("all");
  const { playClick } = useSound();

  const visibleServices =
    activeFilter === "all"
      ? services
      : services.filter((item) => item.category === activeFilter);

  return (
    <Section id="services-bento" surface="primary" spacing="regular">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        {showHeader ? (
          <Heading
            eyebrow="Capabilities"
            title={
              <>
                Everything your brand needs to{" "}
                <span className="text-[#0B4DA2] dark:text-[#85A3D6]">build, launch &amp; grow</span>.
              </>
            }
            description="Seven integrated disciplines connecting strategy, design, technology, and marketing under one Lahore studio roof."
          />
        ) : (
          <div />
        )}

        {/* Build / Grow / Brand Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter services by discipline"
          className="inline-flex flex-wrap gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-1.5 self-start lg:self-auto"
        >
          {FILTERS.map((tab) => {
            const active = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => {
                  playClick();
                  setActiveFilter(tab.id);
                }}
                className={cn(
                  "relative rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer",
                  active
                    ? "text-white"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="service-filter-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#0B4DA2]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Modern Bento Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 sm:gap-6">
        <AnimatePresence mode="popLayout" initial={false}>
          {visibleServices.map((service) => {
            const Icon = iconMap[service.iconName];
            const spanClass =
              activeFilter !== "all"
                ? "lg:col-span-6"
                : service.bentoSpan === "wide"
                  ? "md:col-span-2 lg:col-span-7"
                  : service.bentoSpan === "tall"
                    ? "lg:col-span-5"
                    : "lg:col-span-4";

            return (
              <motion.div
                layout
                key={service.slug}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className={spanClass}
              >
                <TiltSpotlightCard className="h-full">
                  <Link
                    href={`/services/${service.slug}`}
                    data-cursor="Explore"
                    className="flex h-full flex-col justify-between p-6 sm:p-7"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E8EFF9] dark:bg-[#1B2E4F] text-[#0B4DA2] dark:text-[#85A3D6] group-hover:bg-[#0B4DA2] group-hover:text-white transition-colors duration-300">
                          <Icon className="h-5 w-5" />
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                            {service.categoryLabel}
                          </span>
                          <span className="font-[family-name:var(--font-mono)] text-xs text-[var(--text-muted)]">
                            {service.number}
                          </span>
                        </div>
                      </div>

                      <h3 className="mt-5 font-[family-name:var(--font-display)] text-xl sm:text-2xl font-bold tracking-tight leading-snug text-[var(--text-primary)] group-hover:text-[#0B4DA2] dark:group-hover:text-[#85A3D6] transition-colors">
                        {service.title}
                      </h3>

                      <p className="mt-2.5 text-sm sm:text-[0.95rem] leading-relaxed text-[var(--text-secondary)]">
                        {service.summary}
                      </p>

                      {/* Sub-services */}
                      <ul className="mt-5 space-y-2 border-t border-[var(--border-subtle)] pt-4 opacity-90 lg:opacity-80 lg:group-hover:opacity-100 transition-opacity duration-300">
                        {service.subServices.map((sub) => (
                          <li
                            key={sub}
                            className="flex items-center gap-2.5 text-xs sm:text-sm text-[var(--text-secondary)]"
                          >
                            <span
                              aria-hidden="true"
                              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#5B7FC0]"
                            />
                            {sub}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Morphing Arrow Footer */}
                    <div className="mt-6 flex items-center justify-between pt-2 text-sm font-semibold text-[#0B4DA2] dark:text-[#85A3D6]">
                      <span>Explore {service.shortTitle}</span>
                      <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-secondary)] group-hover:bg-[#0B4DA2] group-hover:border-[#0B4DA2] group-hover:text-white transition-all duration-300">
                        <ArrowRight className="h-4 w-4 transition-all duration-300 group-hover:opacity-0 group-hover:translate-x-2" />
                        <ArrowUpRight className="absolute h-4 w-4 opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0" />
                      </span>
                    </div>
                  </Link>
                </TiltSpotlightCard>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {showHeader && (
        <Reveal delay={0.12} className="mt-9 flex justify-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 font-semibold text-sm text-[#0B4DA2] dark:text-[#85A3D6] hover:underline underline-offset-4"
          >
            Compare all 7 services &amp; deliverables
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Reveal>
      )}
    </Section>
  );
}
