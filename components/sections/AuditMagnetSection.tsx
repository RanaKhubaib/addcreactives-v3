"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Globe, Radar, Sparkles } from "lucide-react";
import { DiagonalStripes } from "@/components/effects/DiagonalStripes";
import { BrandPulseIcon } from "@/components/effects/BrandPulseIcon";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { useToast } from "@/components/ui/Toast";
import { useSound } from "@/hooks/useSound";

export function AuditMagnetSection() {
  const { pushToast } = useToast();
  const { playSuccess } = useSound();

  const [websiteUrl, setWebsiteUrl] = useState("");
  const [email, setEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [phase, setPhase] = useState<"idle" | "scanning" | "done">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!websiteUrl.trim() || !email.trim()) return;

    setPhase("scanning");
    try {
      const [res] = await Promise.all([
        fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            type: "audit",
            websiteUrl: websiteUrl.trim(),
            email: email.trim(),
            sourcePage: "/#audit-magnet",
            websiteUrlHoneypot: honeypot,
          }),
        }),
        new Promise((resolve) => setTimeout(resolve, 1450)),
      ]);

      const json = await res.json();
      if (!res.ok || !json.ok) {
        setPhase("idle");
        pushToast({
          tone: "error",
          title: "Check URL or email",
          description: json.error || "Please enter a valid domain and email address.",
        });
      } else {
        playSuccess();
        setPhase("done");
        pushToast({
          tone: "success",
          title: "Audit request queued!",
          description: "We will send a personalized UX & SEO checklist soon.",
        });
      }
    } catch {
      setPhase("idle");
      pushToast({
        tone: "error",
        title: "Network issue",
        description: "Please try again or message us directly on WhatsApp.",
      });
    }
  };

  return (
    <Section id="audit-magnet" surface="primary" spacing="regular">
      <div className="relative overflow-hidden rounded-[32px] border border-[#0B4DA2]/25 bg-gradient-to-br from-[#0A0F1C] via-[#11284B] to-[#163E73] p-7 sm:p-12 lg:p-14 text-white shadow-[0_32px_80px_-24px_rgba(11,77,162,0.45)]">
        <DiagonalStripes variant="inverted" className="absolute inset-0 opacity-25" />

        <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.14em] text-[#85A3D6]">
              <Sparkles className="h-3.5 w-3.5" />
              Free Website &amp; SEO Audit
            </div>

            <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-[-0.03em] leading-[1.08]">
              Curious what is slowing down your enquiries?
            </h2>

            <p className="text-sm sm:text-base leading-relaxed text-[#B8C7E0]">
              Drop your website URL and email. Our team manually reviews your above-the-fold clarity,
              mobile speed bottlenecks, and technical SEO basics—sending back plain-English action
              notes within one business day. No automated PDF fluff.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-[24px] border border-white/15 bg-white/10 p-6 sm:p-7 backdrop-blur-xl">
              {phase === "scanning" && (
                <div className="py-8 text-center space-y-4">
                  <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-[#85A3D6]/40 bg-[#0B4DA2]/30">
                    <Radar className="h-9 w-9 text-[#85A3D6] animate-spin" />
                    <motion.span
                      animate={{ scale: [1, 1.5, 1], opacity: [0.6, 0, 0.6] }}
                      transition={{ duration: 1.4, repeat: Infinity }}
                      className="absolute inset-0 rounded-full border border-[#85A3D6]"
                    />
                  </div>
                  <p className="font-[family-name:var(--font-display)] text-lg font-bold">
                    Queuing manual site inspection...
                  </p>
                  <p className="font-[family-name:var(--font-mono)] text-xs text-[#B8C7E0]">
                    Logging {websiteUrl} · Preparing UX &amp; SEO checklist
                  </p>
                </div>
              )}

              {phase === "done" && (
                <div className="py-8 text-center space-y-4">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-400/20 text-emerald-300">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold">
                    Audit request confirmed!
                  </h3>
                  <p className="text-sm text-[#B8C7E0]">
                    We logged <strong>{websiteUrl}</strong> and will send your tailored review to{" "}
                    <strong>{email}</strong>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setPhase("idle");
                      setWebsiteUrl("");
                    }}
                    className="text-xs font-semibold text-[#85A3D6] underline underline-offset-4 cursor-pointer"
                  >
                    Submit another website
                  </button>
                </div>
              )}

              {phase === "idle" && (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    className="hidden"
                  />

                  <div className="flex items-center justify-between mb-1">
                    <span className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-[#85A3D6]">
                      Request Free Review
                    </span>
                    <BrandPulseIcon className="h-6 w-6" />
                  </div>

                  <div>
                    <label htmlFor="audit-url" className="block text-xs font-medium text-[#B8C7E0] mb-1.5">
                      Website URL
                    </label>
                    <div className="relative">
                      <Globe className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#85A3D6]" />
                      <input
                        id="audit-url"
                        type="text"
                        required
                        value={websiteUrl}
                        onChange={(e) => setWebsiteUrl(e.target.value)}
                        placeholder="https://yourwebsite.com"
                        className="h-12 w-full rounded-xl border border-white/20 bg-[#0A0F1C]/50 pr-4 pl-10 text-sm text-white placeholder:text-[#8396B8] focus:border-[#85A3D6] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="audit-email" className="block text-xs font-medium text-[#B8C7E0] mb-1.5">
                      Where should we send the notes?
                    </label>
                    <input
                      id="audit-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="founder@yourcompany.com"
                      className="h-12 w-full rounded-xl border border-white/20 bg-[#0A0F1C]/50 px-4 text-sm text-white placeholder:text-[#8396B8] focus:border-[#85A3D6] focus:outline-none"
                    />
                  </div>

                  <Button type="submit" variant="primary" size="lg" className="w-full">
                    Send My Free Audit Request
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
