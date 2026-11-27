"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUp, ArrowUpRight, CheckCircle2, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { DiagonalStripes } from "@/components/effects/DiagonalStripes";
import { Magnetic } from "@/components/effects/Magnetic";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { useToast } from "@/components/ui/Toast";
import { services } from "@/data/services";
import { siteConfig } from "@/data/site-config";
import { useSound } from "@/hooks/useSound";

function LahoreLocalClock() {
  const [timeStr, setTimeStr] = useState<string>("");

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
          timeZone: siteConfig.address.timezone,
        }).format(new Date());
        setTimeStr(formatted);
      } catch {
        setTimeStr("PKT UTC+5");
      }
    };

    updateClock();
    const timer = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-xs text-[#B8C7E0]">
      <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
      <span>Lahore, PK · {timeStr || "PKT (UTC+5)"}</span>
    </div>
  );
}

export function Footer() {
  const { pushToast } = useToast();
  const { playSuccess, playClick } = useSound();
  const [email, setEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "newsletter",
          email: email.trim(),
          sourcePage: window.location.pathname,
          websiteUrlHoneypot: honeypot,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        pushToast({
          tone: "error",
          title: "Subscription failed",
          description: json.error || "Please enter a valid email address.",
        });
      } else {
        playSuccess();
        setSubscribed(true);
        setEmail("");
        pushToast({
          tone: "success",
          title: "Subscribed!",
          description: "Welcome to ADD Creatives notes & insights.",
        });
      }
    } catch {
      pushToast({
        tone: "error",
        title: "Network error",
        description: "Please try again in a moment.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const scrollToTop = () => {
    playClick();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden bg-[#0A0F1C] text-white border-t border-white/10">
      <DiagonalStripes variant="inverted" className="h-4 w-full opacity-55 border-b border-white/10" />

      <div className="mx-auto max-w-[1360px] px-5 pt-16 pb-10 sm:px-8 lg:px-10 lg:pt-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand & Newsletter */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex flex-wrap items-center gap-4">
              <BrandLogo inverted size="lg" />
            </div>

            <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#B8C7E0]">
              {siteConfig.description}
            </p>

            <LahoreLocalClock />

            {/* Newsletter */}
            <div className="pt-2 max-w-md">
              <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.14em] text-[#85A3D6] mb-3">
                Quarterly Insights · Zero Spam
              </p>

              {subscribed ? (
                <div className="flex items-center gap-2.5 rounded-2xl border border-[#5B7FC0]/35 bg-[#163E73]/40 px-4 py-3 text-sm text-white">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#85A3D6]" />
                  <span>You are on the list. Expect crisp notes on web, SEO & growth.</span>
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    className="hidden"
                  />
                  <label htmlFor="footer-newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="footer-newsletter-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="h-11 flex-1 rounded-full border border-white/15 bg-white/5 px-4 text-sm text-white placeholder:text-[#8396B8] focus:border-[#5B7FC0] focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={submitting}
                    className="h-11 rounded-full bg-[#0B4DA2] px-6 text-sm font-semibold text-white hover:bg-[#5B7FC0] transition-colors cursor-pointer disabled:opacity-50"
                  >
                    {submitting ? "Joining..." : "Subscribe"}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Sitemap */}
          <div className="sm:grid sm:grid-cols-3 gap-8 lg:col-span-7 space-y-10 sm:space-y-0">
            <div>
              <h3 className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.15em] text-[#85A3D6] mb-4">
                Navigation
              </h3>
              <ul className="space-y-2.5 text-sm text-[#B8C7E0]">
                {[
                  { label: "Home", href: "/" },
                  { label: "Services", href: "/services" },
                  { label: "Selected Work", href: "/case-studies" },
                  { label: "About Us", href: "/about" },
                  { label: "Blog & Guides", href: "/blog" },
                  { label: "Start a Project", href: "/contact" },
                ].map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="link-sweep hover:text-white transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.15em] text-[#85A3D6] mb-4">
                Services
              </h3>
              <ul className="space-y-2.5 text-sm text-[#B8C7E0]">
                {services.map((svc) => (
                  <li key={svc.slug}>
                    <Link
                      href={`/services/${svc.slug}`}
                      className="link-sweep hover:text-white transition-colors"
                    >
                      {svc.shortTitle}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.15em] text-[#85A3D6] mb-4">
                Lahore Studio
              </h3>
              <ul className="space-y-3 text-sm text-[#B8C7E0]">
                <li>
                  <a
                    href={siteConfig.address.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-2.5 hover:text-white transition-colors"
                  >
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#5B7FC0]" />
                    <span>{siteConfig.address.full}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.phoneHref}
                    className="flex items-center gap-2.5 hover:text-white transition-colors"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#5B7FC0]" />
                    <span>{siteConfig.phone}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 hover:text-white transition-colors"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0 text-[#5B7FC0]" />
                    <span>WhatsApp: {siteConfig.whatsappNumber}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="flex items-center gap-2.5 hover:text-white transition-colors"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#5B7FC0]" />
                    <span>{siteConfig.email}</span>
                  </a>
                </li>
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {siteConfig.socials.map((soc) => (
                  <a
                    key={soc.label}
                    href={soc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={soc.label}
                    className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-[#B8C7E0] hover:border-[#5B7FC0] hover:text-white transition-colors"
                  >
                    {soc.label}
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Giant Hover-Reveal Brand Wordmark */}
        <div className="group relative mt-16 border-y border-white/10 py-6 sm:py-10 overflow-hidden select-none">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-diagonal-stripes-light opacity-0 group-hover:opacity-60 transition-opacity duration-500"
          />
          <div className="relative flex items-center justify-between gap-6">
            <p className="font-[family-name:var(--font-display)] text-[10vw] sm:text-[9vw] lg:text-[6.8rem] font-extrabold tracking-[-0.03em] leading-[0.95] text-white/15 group-hover:text-white transition-colors duration-500">
              <span className="text-[#5B7FC0]/50 group-hover:text-[#5B7FC0] transition-colors duration-500">
                ADD
              </span>{" "}
              CREATIVES
            </p>
            <Magnetic>
              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Back to top"
                className="flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-full border border-white/20 bg-[#163E73] text-white hover:bg-[#0B4DA2] transition-colors cursor-pointer"
              >
                <ArrowUp className="h-5 w-5" />
              </button>
            </Magnetic>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#8396B8]">
          <p>© 2026 ADD Creatives. All rights reserved. · {siteConfig.tagline}</p>
          <div className="flex items-center gap-5">
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <a
              href={siteConfig.address.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Directions (Lahore)
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
