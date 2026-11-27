"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, Search, X } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/data/site-config";
import { cn } from "@/lib/utils";
import { SoundToggle } from "./SoundToggle";

function openCommandPalette() {
  window.dispatchEvent(new CustomEvent("ac:open-command-palette"));
}

function NavLinksDesktop() {
  const pathname = usePathname();
  return (
    <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
      {siteConfig.navLinks.map((link) => {
        const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
        return (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "link-sweep text-sm font-medium transition-colors",
              active
                ? "text-[#0B4DA2]"
                : "text-[#435069] hover:text-[#0A0F1C]"
            )}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}

function MobileMenuDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname();

  useEffect(() => {
    onClose();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-x-0 top-[72px] z-[85] border-b border-[var(--border-subtle)] bg-white/95 p-6 backdrop-blur-xl lg:hidden shadow-2xl"
        >
          <div className="flex flex-col gap-3">
            {siteConfig.navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={onClose}
                className="flex items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3.5 font-[family-name:var(--font-display)] text-lg font-semibold text-[#0A0F1C]"
              >
                {link.label}
                <ArrowUpRight className="h-4 w-4 text-[#0B4DA2]" />
              </Link>
            ))}

            <button
              type="button"
              onClick={() => {
                onClose();
                openCommandPalette();
              }}
              className="mt-1 flex items-center justify-between rounded-2xl border border-[var(--border-subtle)] px-4 py-3 text-sm font-medium text-[#435069] cursor-pointer"
            >
              <span>Quick search (Cmd / Ctrl + K)</span>
              <Search className="h-4 w-4" />
            </button>

            <div className="mt-2 grid grid-cols-2 gap-3">
              <Button href="/contact" variant="primary" size="md" className="w-full">
                Start a project
              </Button>
              <Button
                href={siteConfig.whatsappUrl}
                external
                variant="secondary"
                size="md"
                className="w-full"
              >
                WhatsApp
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Header is always solid white — no transparent state, so the navy links
          are readable on every page and at every scroll position. */}
      <header className="sticky top-0 z-[80] w-full border-b border-[var(--border-subtle)] bg-white shadow-[0_8px_30px_rgba(10,15,28,0.06)]">
        <div className="mx-auto flex h-[72px] sm:h-[80px] max-w-[1360px] items-center justify-between px-5 sm:px-8 lg:px-10">
          <Link href="/" aria-label="ADD Creatives Home" className="shrink-0">
            <BrandLogo size="md" />
          </Link>

          <Suspense fallback={<div className="hidden lg:block w-80" />}>
            <NavLinksDesktop />
          </Suspense>

          <div className="flex items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={openCommandPalette}
              aria-label="Search pages and services"
              className="hidden sm:inline-flex h-9 items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 text-xs font-medium text-[#435069] hover:border-[#0B4DA2]/50 hover:text-[#0A0F1C] transition-colors cursor-pointer"
            >
              <Search className="h-3.5 w-3.5 text-[#0B4DA2]" />
              <span className="hidden md:inline">Search</span>
              <kbd className="rounded bg-white px-1.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] text-[#6A7891] border border-[var(--border-subtle)]">
                ⌘K
              </kbd>
            </button>

            <SoundToggle />

            <div className="hidden md:block pl-1">
              <Button href="/contact" variant="primary" size="sm" magnetic>
                Start a project
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Button>
            </div>

            <button
              type="button"
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[#0A0F1C] lg:hidden cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <Suspense fallback={null}>
        <MobileMenuDrawer open={mobileOpen} onClose={() => setMobileOpen(false)} />
      </Suspense>
    </>
  );
}
