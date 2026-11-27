"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import { useCookieConsent } from "@/hooks/useCookieConsent";

export function CookieConsent() {
  const { status, mounted, acceptCookies, declineCookies } = useCookieConsent();

  if (!mounted || status !== "pending") return null;

  return (
    <AnimatePresence>
      <motion.aside
        aria-label="Cookie preferences"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 18 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="fixed bottom-4 left-4 right-20 sm:left-auto sm:right-24 sm:bottom-5 z-[86] max-w-md rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)]/95 px-4 py-3.5 backdrop-blur-md shadow-[0_18px_42px_-12px_rgba(10,15,28,0.22)]"
      >
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#E8EFF9] dark:bg-[#1B2E4F] text-[#0B4DA2] dark:text-[#85A3D6]">
            <ShieldCheck className="h-4 w-4" />
          </div>
          <div className="space-y-2.5">
            <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
              Optional analytics cookies (GA4 &amp; Meta Pixel) load only after consent.{" "}
              <Link
                href="/privacy"
                className="font-semibold text-[#0B4DA2] dark:text-[#85A3D6] underline underline-offset-2"
              >
                Privacy
              </Link>
              .
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={acceptCookies}
                className="rounded-full bg-[#0B4DA2] px-3.5 py-1.5 text-[11px] font-semibold text-white hover:bg-[#163E73] transition-colors cursor-pointer"
              >
                Accept
              </button>
              <button
                type="button"
                onClick={declineCookies}
                className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-1.5 text-[11px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
              >
                Essential only
              </button>
            </div>
          </div>
        </div>
      </motion.aside>
    </AnimatePresence>
  );
}
