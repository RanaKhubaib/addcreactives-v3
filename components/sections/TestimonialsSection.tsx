"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { siteConfig } from "@/data/site-config";
import { testimonials } from "@/data/testimonials";
import { useSound } from "@/hooks/useSound";

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const { playClick } = useSound();

  if (!siteConfig.flags.SHOW_TESTIMONIALS) {
    return null;
  }

  const total = testimonials.length;
  const current = testimonials[activeIndex];

  const prev = () => {
    playClick();
    setActiveIndex((i) => (i - 1 + total) % total);
  };

  const next = () => {
    playClick();
    setActiveIndex((i) => (i + 1) % total);
  };

  return (
    <Section id="testimonials" surface="secondary" spacing="regular">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
        <Heading
          eyebrow="Client Voices"
          title="Words from partners we collaborate with."
        />
        <div className="flex items-center gap-3">
          <Badge variant="subtle">Sample placeholders · Replace in /data/testimonials.ts</Badge>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-[28px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-7 sm:p-11 shadow-[0_24px_60px_-20px_rgba(22,62,115,0.12)]">
        <div className="flex items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-1 text-[#0B4DA2] dark:text-[#85A3D6]" aria-label={`${current.rating} out of 5 stars`}>
            {Array.from({ length: current.rating }).map((_, idx) => (
              <Star key={idx} className="h-4 w-4 fill-current" />
            ))}
          </div>
          <Badge variant="brand">{current.serviceTag}</Badge>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            data-cursor="Drag"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.22}
            onDragEnd={(_, info) => {
              if (info.offset.x < -45) next();
              if (info.offset.x > 45) prev();
            }}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="cursor-grab active:cursor-grabbing select-none"
          >
            <Quote className="h-8 w-8 text-[#5B7FC0]/45 mb-4" aria-hidden="true" />
            <blockquote className="font-[family-name:var(--font-display)] text-xl sm:text-3xl font-semibold tracking-tight leading-[1.3] text-[var(--text-primary)] max-w-4xl">
              &ldquo;{current.quote}&rdquo;
            </blockquote>

            <div className="mt-8 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#0B4DA2] to-[#163E73] font-[family-name:var(--font-mono)] text-sm font-bold text-white">
                {current.initials}
              </div>
              <div>
                <p className="text-base font-bold text-[var(--text-primary)]">{current.author}</p>
                <p className="text-xs sm:text-sm text-[var(--text-muted)]">
                  {current.role} · {current.company}
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Controls */}
        <div className="mt-8 flex items-center justify-between border-t border-[var(--border-subtle)] pt-6">
          <div className="flex items-center gap-2">
            {testimonials.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                aria-label={`View quote ${idx + 1}`}
                onClick={() => {
                  playClick();
                  setActiveIndex(idx);
                }}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === activeIndex
                    ? "w-8 bg-[#0B4DA2] dark:bg-[#85A3D6]"
                    : "w-2 bg-[var(--border-strong)]"
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] hover:border-[#0B4DA2] hover:text-[#0B4DA2] transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] hover:border-[#0B4DA2] hover:text-[#0B4DA2] transition-colors cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </Section>
  );
}
