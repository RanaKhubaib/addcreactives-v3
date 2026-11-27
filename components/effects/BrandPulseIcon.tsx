"use client";

import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Brand pulse micro-icon — pure CSS, no animation runtime.
 * Concentric ring expanding and fading (2s, 2 cycles) around a pulsing core dot,
 * matching the previous vector animation's look and timing.
 */
export function BrandPulseIcon({ className = "h-8 w-8" }: { className?: string }) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return (
      <span
        aria-hidden="true"
        className={`inline-flex items-center justify-center rounded-full bg-[#0B4DA2]/15 ${className}`}
      >
        <span className="h-2.5 w-2.5 rounded-full bg-[#0B4DA2]" />
      </span>
    );
  }

  return (
    <span aria-hidden="true" className={`relative inline-flex items-center justify-center ${className}`}>
      <span className="animate-brand-pulse-ring absolute inset-0 rounded-full border-[3px] border-[#0B4DA2]" />
      <span className="animate-brand-pulse-core relative h-2.5 w-2.5 rounded-full bg-[#5B7FC0]" />
    </span>
  );
}
