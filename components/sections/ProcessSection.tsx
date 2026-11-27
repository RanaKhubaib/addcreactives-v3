"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Check } from "lucide-react";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { processSteps } from "@/data/process";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function ProcessSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end end"],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <Section id="process" surface="primary" spacing="regular">
      <div ref={containerRef} className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left Sticky Overview & Animated Progress Line */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28 space-y-8">
            <Heading
              eyebrow="Service Flow"
              title="Four clear phases from first listen to compounding growth."
              description="Every ADD Creatives engagement follows the same disciplined rhythm—eliminating guesswork while giving founders visibility at every milestone."
            />

            {/* Animated Connecting SVG / Progress Indicator */}
            <div className="hidden lg:block rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6">
              <div className="relative pl-8 space-y-5">
                {/* Base vertical track */}
                <div
                  aria-hidden="true"
                  className="absolute top-2 bottom-2 left-3 w-[2px] rounded-full bg-[var(--border-strong)]"
                />
                {/* Scroll-linked animated active track */}
                <motion.div
                  aria-hidden="true"
                  style={prefersReduced ? { scaleY: 1 } : { scaleY: lineScaleY, transformOrigin: "top" }}
                  className="absolute top-2 bottom-2 left-3 w-[2px] rounded-full bg-[#0B4DA2] dark:bg-[#85A3D6]"
                />

                {processSteps.map((step) => (
                  <div key={step.step} className="relative flex items-center justify-between">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[25px] flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[#0B4DA2] bg-[var(--bg-primary)]"
                    />
                    <span className="font-[family-name:var(--font-display)] text-base font-bold text-[var(--text-primary)]">
                      {step.step} · {step.title}
                    </span>
                    <span className="font-[family-name:var(--font-mono)] text-[11px] text-[var(--text-muted)]">
                      Phase {Number(step.step)}/4
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Sticky Stacking Cards */}
        <div className="lg:col-span-7 space-y-8">
          {processSteps.map((step, index) => {
            const topOffset = 96 + index * 20;
            return (
              <div
                key={step.step}
                style={{ top: `${topOffset}px` }}
                className="lg:sticky rounded-[28px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-7 sm:p-9 shadow-[0_24px_60px_-20px_rgba(22,62,115,0.14)]"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
                  <div className="flex items-center gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0B4DA2] to-[#163E73] font-[family-name:var(--font-mono)] text-sm font-bold text-white shadow-md">
                      {step.step}
                    </span>
                    <div>
                      <h3 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                        {step.title}
                      </h3>
                      <p className="text-xs sm:text-sm font-medium text-[#0B4DA2] dark:text-[#85A3D6]">
                        {step.subtitle}
                      </p>
                    </div>
                  </div>
                </div>

                <p className="mt-5 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                  {step.description}
                </p>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {step.deliverables.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2.5 text-xs sm:text-sm text-[var(--text-primary)]"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0B4DA2] dark:text-[#85A3D6]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-5 rounded-2xl bg-[#E8EFF9]/70 dark:bg-[#1B2E4F]/70 px-4 py-3 text-xs sm:text-sm text-[#163E73] dark:text-[#B8C7E0]">
                  <strong className="font-semibold">Phase outcome:</strong> {step.outcome}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
