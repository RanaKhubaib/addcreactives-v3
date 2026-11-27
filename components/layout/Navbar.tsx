"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Clapperboard,
  Code2,
  Menu,
  Palette,
  Search,
  SearchCheck,
  Share2,
  ShoppingBag,
  TrendingUp,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Button } from "@/components/ui/Button";
import { services, type ServiceItem } from "@/data/services";
import { siteConfig } from "@/data/site-config";
import { cn } from "@/lib/utils";
import { SoundToggle } from "./SoundToggle";
import { ThemeToggle } from "./ThemeToggle";

const serviceIconMap: Record<ServiceItem["iconName"], typeof Code2> = {
  Code2,
  ShoppingBag,
  SearchCheck,
  Share2,
  TrendingUp,
  Palette,
  Clapperboard,
};

function openCommandPalette() {
  window.dispatchEvent(new CustomEvent("ac:open-command-palette"));
}

/**
 * Full-width Services mega menu.
 * Opens on hover AND on click/tap. Hover handling lives at header level with
 * a 150ms delayed close, so moving the mouse from the trigger down into the
 * panel never kills it. Esc, route change and clicking outside close it.
 */
function ServicesMegaMenu({
  open,
  pinned,
  onOpen,
  onScheduleClose,
  onTogglePin,
  onClose,
}: {
  open: boolean;
  pinned: boolean;
  onOpen: () => void;
  onScheduleClose: () => void;
  onTogglePin: () => void;
  onClose: () => void;
}) {
  return (
    <div
      className="hidden lg:block"
      onMouseEnter={onOpen}
      onMouseLeave={onScheduleClose}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={onTogglePin}
        className={cn(
          "link-sweep inline-flex items-center gap-1.5 text-sm font-medium transition-colors cursor-pointer",
          open || pinned
            ? "text-[#0B4DA2] dark:text-[#85A3D6]"
            : "text-[#435069] dark:text-[#B8C7E0] hover:text-[#0A0F1C] dark:hover:text-white"
        )}
      >
        Services
        <ChevronDown
          className={cn(
            "h-3.5 w-3.5 transition-transform duration-200",
            open && "rotate-180"
          )}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-x-0 top-full border-b border-[var(--border-subtle)] bg-white dark:bg-[#0A0F1C] shadow-[0_32px_64px_-24px_rgba(10,15,28,0.28)] dark:shadow-[0_32px_64px_-24px_rgba(0,0,0,0.7)]"
          >
            <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10 py-8 lg:py-10">
              <div className="flex items-end justify-between gap-6">
                <div>
                  <p className="font-[family-name:var(--font-mono)] text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0B4DA2] dark:text-[#85A3D6]">
                    What we do
                  </p>
                  <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                    Seven disciplines, one studio.
                  </h2>
                </div>
                <Link
                  href="/services"
                  onClick={onClose}
                  className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B4DA2] dark:text-[#85A3D6] hover:underline underline-offset-4 shrink-0"
                >
                  View all services
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="mt-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {services.map((service) => {
                  const Icon = serviceIconMap[service.iconName];
                  return (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      onClick={onClose}
                      className="group flex items-start gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 sm:p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0B4DA2]/45 dark:hover:border-[#5B7FC0]/50 hover:shadow-[0_16px_36px_-16px_rgba(11,77,162,0.35)]"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#E8EFF9] dark:bg-[#1B2E4F] text-[#0B4DA2] dark:text-[#85A3D6] group-hover:bg-[#0B4DA2] group-hover:text-white transition-colors duration-200">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="min-w-0">
                        <span className="flex items-center gap-2">
                          <span className="font-[family-name:var(--font-display)] text-[15px] font-bold leading-snug text-[var(--text-primary)] group-hover:text-[#0B4DA2] dark:group-hover:text-[#85A3D6] transition-colors">
                            {service.title}
                          </span>
                        </span>
                        <span className="mt-1 block text-[13px] leading-relaxed text-[var(--text-secondary)] line-clamp-2">
                          {service.tagline}
                        </span>
                        <span className="mt-2 flex items-center gap-2 font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                          <span>{service.number}</span>
                          <span aria-hidden="true">·</span>
                          <span>{service.categoryLabel}</span>
                        </span>
                      </span>
                    </Link>
                  );
                })}

                {/* Seventh slot is the CTA tile so the 3-col grid stays balanced */}
                <Link
                  href="/contact"
                  onClick={onClose}
                  className="group flex flex-col justify-between rounded-2xl bg-gradient-to-br from-[#0B4DA2] to-[#163E73] p-5 text-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_-16px_rgba(11,77,162,0.6)]"
                >
                  <span>
                    <span className="font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-[0.16em] text-[#85A3D6]">
                      Not sure what you need?
                    </span>
                    <span className="mt-2 block font-[family-name:var(--font-display)] text-lg font-bold leading-snug">
                      Tell us about your project — we will point you to the right service.
                    </span>
                  </span>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold">
                    Start a project
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </Link>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-5 text-sm">
                <p className="text-[var(--text-secondary)]">
                  Strategy, design, technology &amp; marketing — under one Lahore studio roof.
                </p>
                <Link
                  href="/services"
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#0B4DA2] dark:text-[#85A3D6] hover:underline underline-offset-4"
                >
                  Compare all 7 services
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function NavLinksDesktop({
  megaOpen,
  megaPinned,
  onMegaOpen,
  onMegaScheduleClose,
  onMegaTogglePin,
  onMegaClose,
}: {
  megaOpen: boolean;
  megaPinned: boolean;
  onMegaOpen: () => void;
  onMegaScheduleClose: () => void;
  onMegaTogglePin: () => void;
  onMegaClose: () => void;
}) {
  const pathname = usePathname();
  return (
    <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
      {siteConfig.navLinks.map((link) => {
        if (link.label === "Services") {
          return (
            <ServicesMegaMenu
              key={link.href}
              open={megaOpen}
              pinned={megaPinned}
              onOpen={onMegaOpen}
              onScheduleClose={onMegaScheduleClose}
              onTogglePin={onMegaTogglePin}
              onClose={onMegaClose}
            />
          );
        }
        const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
        return (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "link-sweep text-sm font-medium transition-colors",
              active
                ? "text-[#0B4DA2] dark:text-[#85A3D6]"
                : "text-[#435069] dark:text-[#B8C7E0] hover:text-[#0A0F1C] dark:hover:text-white"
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
  const [servicesOpen, setServicesOpen] = useState(false);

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
          className="fixed inset-x-0 top-[72px] z-[85] border-b border-[var(--border-subtle)] bg-white/95 dark:bg-[#0A0F1C]/95 p-6 backdrop-blur-xl lg:hidden shadow-2xl"
        >
          <div className="flex flex-col gap-3">
            {siteConfig.navLinks.map((link) => {
              if (link.label === "Services") {
                return (
                  <div
                    key={link.href}
                    className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]"
                  >
                    <button
                      type="button"
                      aria-expanded={servicesOpen}
                      onClick={() => setServicesOpen((prev) => !prev)}
                      className="flex w-full items-center justify-between px-4 py-3.5 font-[family-name:var(--font-display)] text-lg font-semibold text-[#0A0F1C] dark:text-white cursor-pointer"
                    >
                      {link.label}
                      <ChevronDown
                        className={cn(
                          "h-5 w-5 text-[#0B4DA2] dark:text-[#85A3D6] transition-transform duration-200",
                          servicesOpen && "rotate-180"
                        )}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {servicesOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="space-y-1 px-3 pb-3">
                            {services.map((service) => {
                              const Icon = serviceIconMap[service.iconName];
                              return (
                                <Link
                                  key={service.slug}
                                  href={`/services/${service.slug}`}
                                  onClick={onClose}
                                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[#0B4DA2] dark:hover:text-[#85A3D6] transition-colors"
                                >
                                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E8EFF9] dark:bg-[#1B2E4F] text-[#0B4DA2] dark:text-[#85A3D6]">
                                    <Icon className="h-4 w-4" />
                                  </span>
                                  <span className="min-w-0">
                                    <span className="block truncate">{service.title}</span>
                                    <span className="block text-xs text-[var(--text-muted)]">
                                      {service.categoryLabel}
                                    </span>
                                  </span>
                                </Link>
                              );
                            })}
                            <Link
                              href="/services"
                              onClick={onClose}
                              className="mt-1 flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold text-[#0B4DA2] dark:text-[#85A3D6] hover:bg-[var(--bg-elevated)] transition-colors"
                            >
                              View all services
                              <ArrowRight className="h-4 w-4" />
                            </Link>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={onClose}
                  className="flex items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3.5 font-[family-name:var(--font-display)] text-lg font-semibold text-[#0A0F1C] dark:text-white"
                >
                  {link.label}
                  <ArrowUpRight className="h-4 w-4 text-[#0B4DA2] dark:text-[#85A3D6]" />
                </Link>
              );
            })}

            <button
              type="button"
              onClick={() => {
                onClose();
                openCommandPalette();
              }}
              className="mt-1 flex items-center justify-between rounded-2xl border border-[var(--border-subtle)] px-4 py-3 text-sm font-medium text-[#435069] dark:text-[#B8C7E0] cursor-pointer"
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
  const [megaOpen, setMegaOpen] = useState(false);
  const [megaPinned, setMegaPinned] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pinnedRef = useRef(false);
  const pathname = usePathname();

  const clearCloseTimer = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const openMega = () => {
    clearCloseTimer();
    setMegaOpen(true);
  };

  const scheduleMegaClose = () => {
    clearCloseTimer();
    closeTimer.current = setTimeout(() => {
      if (!pinnedRef.current) setMegaOpen(false);
    }, 150);
  };

  const closeMega = () => {
    clearCloseTimer();
    pinnedRef.current = false;
    setMegaPinned(false);
    setMegaOpen(false);
  };

  const toggleMegaPin = () => {
    clearCloseTimer();
    if (pinnedRef.current) {
      closeMega();
    } else {
      pinnedRef.current = true;
      setMegaPinned(true);
      setMegaOpen(true);
    }
  };

  // Close the mega menu on route change. Adjusting state during render when
  // the pathname changes is the React-documented pattern for this — it runs
  // before paint and never cascades like a setState-in-effect would.
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMegaPinned(false);
    setMegaOpen(false);
  }

  // Keep the pinned ref in sync for the delayed-close timeout closure.
  useEffect(() => {
    pinnedRef.current = megaPinned;
  }, [megaPinned]);

  useEffect(() => {
    if (!megaOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMega();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [megaOpen]);

  useEffect(() => clearCloseTimer, []);

  return (
    <>
      {/* Header is always solid — white in light mode, dark navy in dark mode —
          so the links stay readable on every page and at every scroll position. */}
      <header
        className="sticky top-0 z-[80] w-full border-b border-[var(--border-subtle)] bg-white dark:bg-[#0A0F1C] shadow-[0_8px_30px_rgba(10,15,28,0.06)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.45)]"
        onMouseLeave={scheduleMegaClose}
      >
        <div className="mx-auto flex h-[72px] sm:h-[80px] max-w-[1360px] items-center justify-between px-5 sm:px-8 lg:px-10">
          <Link href="/" aria-label="ADD Creatives Home" className="shrink-0">
            <BrandLogo size="md" />
          </Link>

          <Suspense fallback={<div className="hidden lg:block w-80" />}>
            <NavLinksDesktop
              megaOpen={megaOpen}
              megaPinned={megaPinned}
              onMegaOpen={openMega}
              onMegaScheduleClose={scheduleMegaClose}
              onMegaTogglePin={toggleMegaPin}
              onMegaClose={closeMega}
            />
          </Suspense>

          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Search is icon-only — opens the lazy command palette. */}
            <button
              type="button"
              onClick={openCommandPalette}
              aria-label="Search pages and services"
              title="Search (Cmd / Ctrl + K)"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:border-[#0B4DA2]/50 hover:text-[#0B4DA2] dark:hover:text-[#85A3D6] transition-colors cursor-pointer"
            >
              <Search className="h-4 w-4" />
            </button>

            <ThemeToggle />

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
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[#0A0F1C] dark:text-white lg:hidden cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Click-outside layer: sits below the header, above page content. */}
      {megaOpen && (
        <button
          type="button"
          aria-label="Close services menu"
          onClick={closeMega}
          className="fixed inset-0 z-[79] hidden cursor-default bg-transparent lg:block"
        />
      )}

      <Suspense fallback={null}>
        <MobileMenuDrawer open={mobileOpen} onClose={() => setMobileOpen(false)} />
      </Suspense>
    </>
  );
}
