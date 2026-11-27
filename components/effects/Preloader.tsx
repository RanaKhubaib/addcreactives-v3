"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const SESSION_FLAG = "add_creatives_preloader_seen";

export function Preloader() {
  const prefersReduced = useReducedMotion();
  const [active, setActive] = useState(false);
  const [progress, setProgress] = useState(0);

  const dismiss = useCallback(() => {
    setActive(false);
    try {
      window.sessionStorage.setItem(SESSION_FLAG, "1");
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    if (prefersReduced) return;
    if (window.location.pathname !== "/" || window.scrollY > 80) return;

    try {
      if (window.sessionStorage.getItem(SESSION_FLAG) === "1") return;
    } catch {
      return;
    }

    if (typeof navigator !== "undefined" && navigator.webdriver) {
      return;
    }

    let rafId = 0;
    let closeTimer = 0;
    const duration = 380;
    const start = performance.now();

    const tick = (now: number) => {
      const pct = Math.min(1, (now - start) / duration);
      const eased = Math.round((1 - Math.pow(1 - pct, 3)) * 100);
      setActive(true);
      setProgress(eased);
      if (pct < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        closeTimer = window.setTimeout(dismiss, 80);
      }
    };

    rafId = requestAnimationFrame(tick);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        dismiss();
      }
    };
    window.addEventListener("keydown", onKey);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(closeTimer);
      window.removeEventListener("keydown", onKey);
    };
  }, [prefersReduced, dismiss]);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          role="dialog"
          aria-label="Loading ADD Creatives"
          initial={{ y: "0%" }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[200] flex flex-col justify-between bg-[#0A0F1C] px-6 py-8 sm:px-12 sm:py-10 text-white"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-diagonal-stripes-light opacity-50"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 -right-32 h-[420px] w-[420px] rounded-full bg-[#0B4DA2]/30 blur-3xl"
          />

          <div className="relative z-10 flex items-center justify-between">
            <BrandLogo inverted size="md" />
            <button
              type="button"
              onClick={dismiss}
              className="rounded-full border border-white/20 bg-white/5 px-4 py-1.5 font-[family-name:var(--font-mono)] text-xs uppercase tracking-widest text-white/80 hover:bg-white/15 hover:text-white transition-colors cursor-pointer"
            >
              Skip intro
            </button>
          </div>

          <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[#85A3D6]">
                Lahore · Strategy · Design · Code · Growth
              </p>
              <div className="mt-4 h-1 w-56 sm:w-80 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full bg-gradient-to-r from-[#5B7FC0] to-[#0B4DA2] transition-all duration-75"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <div className="font-[family-name:var(--font-display)] text-6xl sm:text-8xl font-extrabold tracking-tight tabular-nums leading-none">
              {String(progress).padStart(3, "0")}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
