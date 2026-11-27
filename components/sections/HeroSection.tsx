"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, CheckCircle2, MessageCircle, Sparkles, TrendingUp } from "lucide-react";
import { DiagonalStripes } from "@/components/effects/DiagonalStripes";
import { Parallax } from "@/components/effects/Reveal";
import { WebGLHeroBg } from "@/components/effects/WebGLHeroBg";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/data/site-config";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const ROTATING_WORDS = ["Websites", "Stores", "Brands", "Growth"];

export function HeroSection() {
  const prefersReduced = useReducedMotion();
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    if (prefersReduced) return;
    const interval = window.setInterval(() => {
      setWordIndex((prev) => (prev + 1) % ROTATING_WORDS.length);
    }, 2400);
    return () => window.clearInterval(interval);
  }, [prefersReduced]);

  return (
    <section className="relative min-h-[calc(100svh-80px)] overflow-hidden bg-[var(--bg-primary)] py-8 sm:py-12 lg:py-16 flex items-center">
      {/* Interactive Three.js WebGL Mesh + Static CSS Gradient Fallback */}
      <WebGLHeroBg />

      {/* Signature Diagonal Stripe Corner Accent */}
      <DiagonalStripes
        variant="accent"
        className="absolute top-0 right-0 h-48 w-48 sm:h-72 sm:w-72 rounded-bl-[120px] opacity-60"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Headline & CTAs — rendered immediately visible for zero blank flash & instant LCP */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="brand">
                <Sparkles className="h-3 w-3" />
                Lahore Digital Studio · Worldwide Delivery
              </Badge>
              <span className="inline-flex items-center gap-1.5 font-[family-name:var(--font-mono)] text-xs text-[var(--text-muted)]">
                Built for{" "}
                <span className="relative inline-flex h-5 w-[86px] overflow-hidden font-semibold text-[#0B4DA2] dark:text-[#85A3D6]">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={ROTATING_WORDS[wordIndex]}
                      initial={prefersReduced ? false : { y: "100%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1 }}
                      exit={prefersReduced ? undefined : { y: "-100%", opacity: 0 }}
                      transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                      className="inline-block"
                    >
                      {ROTATING_WORDS[wordIndex]}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </span>
            </div>

            <h1 className="font-[family-name:var(--font-display)] text-[2.45rem] sm:text-[3.45rem] lg:text-[4rem] xl:text-[4.35rem] font-extrabold tracking-[-0.028em] leading-[1.06] text-[var(--text-primary)]">
              Digital Solutions That Drive Growth
            </h1>

            <p className="max-w-xl text-base sm:text-lg leading-[1.68] text-[var(--text-secondary)]">
              {siteConfig.description} We craft fast Next.js websites, ecommerce stores, brand
              identities, SEO, and paid media built for real commercial clarity.
            </p>

            {/* Two Magnetic CTAs + Rotating Scroll Badge */}
            <div className="flex flex-wrap items-center gap-3.5 sm:gap-4 pt-1">
              <Button href="/contact" variant="primary" size="lg" magnetic>
                Start a project
                <ArrowUpRight className="h-4 w-4" />
              </Button>

              <Button href={siteConfig.whatsappUrl} external variant="secondary" size="lg" magnetic>
                <MessageCircle className="h-4 w-4 text-[#0B4DA2] dark:text-[#85A3D6]" />
                Chat on WhatsApp
              </Button>

              {/* Rotating Circular Scroll Badge */}
              <a
                href="#services-bento"
                aria-label="Scroll to services"
                className="group ml-auto hidden sm:inline-flex relative h-[76px] w-[76px] items-center justify-center rounded-full"
              >
                <svg
                  viewBox="0 0 100 100"
                  className="h-full w-full animate-spin-slow text-[var(--text-muted)] group-hover:text-[#0B4DA2] dark:group-hover:text-[#85A3D6] transition-colors"
                  aria-hidden="true"
                >
                  <defs>
                    <path
                      id="heroScrollCircle"
                      d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                    />
                  </defs>
                  <text className="fill-current font-[family-name:var(--font-mono)] text-[9.5px] uppercase tracking-[0.22em]">
                    <textPath href="#heroScrollCircle">SCROLL • EXPLORE • ADD •</textPath>
                  </text>
                </svg>
                <span className="absolute flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[#0B4DA2] dark:text-[#85A3D6] group-hover:translate-y-0.5 transition-transform">
                  <ArrowDown className="h-4 w-4" />
                </span>
              </a>
            </div>
          </div>

          {/* Right Floating Glass UI Cards */}
          <div className="lg:col-span-5 relative">
            <Parallax offset={14}>
              <div className="relative mx-auto max-w-md lg:max-w-none space-y-4">
                <div className="rounded-[24px] border border-[var(--surface-glass-border)] bg-[var(--surface-glass)] p-6 backdrop-blur-md shadow-[0_24px_54px_-16px_rgba(11,77,162,0.16)]">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <span className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                        UI Preview · Growth Architecture
                      </span>
                      <p className="mt-1 font-[family-name:var(--font-display)] text-lg font-bold text-[var(--text-primary)]">
                        Full-Funnel Clarity
                      </p>
                    </div>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#0B4DA2] text-white">
                      <TrendingUp className="h-5 w-5" />
                    </span>
                  </div>

                  {/* Stylized Rising Growth Chart SVG */}
                  <div className="mt-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/85 p-4">
                    <div className="mb-2 flex items-center justify-between text-xs text-[var(--text-muted)]">
                      <span>Conversion Flow</span>
                      <span className="font-[family-name:var(--font-mono)] text-[#0B4DA2] dark:text-[#85A3D6] font-semibold">
                        Discover → Evolve
                      </span>
                    </div>
                    <svg
                      viewBox="0 0 320 96"
                      fill="none"
                      aria-hidden="true"
                      className="w-full h-24 overflow-visible"
                    >
                      <defs>
                        <linearGradient id="heroCurveFill" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#0B4DA2" stopOpacity="0.32" />
                          <stop offset="100%" stopColor="#0B4DA2" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M0 78 C 48 76, 72 58, 112 60 C 154 62, 178 36, 224 32 C 264 28, 290 12, 320 8 L 320 96 L 0 96 Z"
                        fill="url(#heroCurveFill)"
                      />
                      <path
                        d="M0 78 C 48 76, 72 58, 112 60 C 154 62, 178 36, 224 32 C 264 28, 290 12, 320 8"
                        stroke="#0B4DA2"
                        className="dark:stroke-[#85A3D6]"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                      <circle cx="320" cy="8" r="5" fill="#0B4DA2" />
                    </svg>
                  </div>

                  {/* Capability Chips */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {["Next.js 16", "Shopify", "Technical SEO", "Google & Meta Ads"].map((chip) => (
                      <span
                        key={chip}
                        className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-1 text-xs font-medium text-[var(--text-secondary)]"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-[20px] border border-[var(--surface-glass-border)] bg-[var(--surface-glass)] p-4 backdrop-blur-md shadow-md">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-[var(--text-primary)] truncate">
                          Sample Lead Notification
                        </p>
                        <p className="text-[11px] text-[var(--text-muted)] truncate">
                          Planner Brief · Custom Store
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-[20px] border border-[#0B4DA2]/25 bg-[#163E73] p-4 text-white shadow-md">
                    <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.14em] text-[#85A3D6]">
                      Mobile Core Web Vitals
                    </p>
                    <p className="mt-1 font-[family-name:var(--font-display)] text-base font-bold">
                      Strategy + Clean Code
                    </p>
                  </div>
                </div>
              </div>
            </Parallax>
          </div>
        </div>
      </div>
    </section>
  );
}
