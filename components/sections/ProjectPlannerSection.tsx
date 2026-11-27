"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { useToast } from "@/components/ui/Toast";
import { services } from "@/data/services";
import { useSound } from "@/hooks/useSound";
import { cn } from "@/lib/utils";

const STAGES = [
  { id: "Starting fresh", desc: "New brand, product, or first digital presence" },
  { id: "Growing & scaling", desc: "Ready to upgrade conversion, SEO, or paid ROAS" },
  { id: "Established refresh", desc: "Modernizing visual identity, speed, or architecture" },
];

const BUDGETS = [
  "Under PKR 150K / $500",
  "PKR 150K – 400K / $500 – $1.5K",
  "PKR 400K – 1M / $1.5K – $4K",
  "PKR 1M+ / $4K+ Custom",
];

const TIMELINES = [
  "ASAP (2 – 4 weeks)",
  "Standard (1 – 2 months)",
  "Flexible (2 – 3+ months)",
];

export function ProjectPlannerSection() {
  const { pushToast } = useToast();
  const { playClick, playSuccess } = useSound();

  const [step, setStep] = useState(1);
  const [selectedServices, setSelectedServices] = useState<string[]>([
    "Web Design & Development",
  ]);
  const [stage, setStage] = useState(STAGES[1].id);
  const [budget, setBudget] = useState(BUDGETS[1]);
  const [timeline, setTimeline] = useState(TIMELINES[1]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [notes, setNotes] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const toggleService = (title: string) => {
    playClick();
    setSelectedServices((prev) =>
      prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]
    );
  };

  const progressPct = (step / 4) * 100;

  const prefilledContactHref = `/contact?services=${encodeURIComponent(
    selectedServices.join(",")
  )}&budget=${encodeURIComponent(budget)}&timeline=${encodeURIComponent(
    timeline
  )}&stage=${encodeURIComponent(stage)}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedServices.length === 0) {
      pushToast({
        tone: "error",
        title: "Choose at least one service",
        description: "Jump back to Step 1 and select a capability.",
      });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "planner",
          name,
          email,
          phone,
          company,
          services: selectedServices,
          businessStage: stage,
          budget,
          timeline,
          message: notes,
          sourcePage: "/#project-planner",
          websiteUrlHoneypot: honeypot,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        pushToast({
          tone: "error",
          title: "Check your details",
          description: json.error || "Please review your name and email address.",
        });
      } else {
        playSuccess();
        setSubmitted(true);
        pushToast({
          tone: "success",
          title: "Project brief received!",
          description: "Our Lahore strategy team will reply within 4 working hours.",
        });
      }
    } catch {
      pushToast({
        tone: "error",
        title: "Submission error",
        description: "Please try again or contact us on WhatsApp.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Section id="project-planner" surface="secondary" spacing="regular">
      <div className="mx-auto max-w-4xl">
        <Heading
          align="center"
          eyebrow="Interactive Project Planner"
          title="Build your project scope in four quick steps."
          description="Select what you need, your growth stage, and preferred pace—then send directly to our team or open the full contact page pre-filled."
          className="mb-10"
        />

        <div className="rounded-[28px] border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-6 sm:p-9 shadow-[0_28px_64px_-22px_rgba(22,62,115,0.16)]">
          {/* Progress Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between text-xs font-medium text-[var(--text-muted)] mb-2.5">
              <span className="font-[family-name:var(--font-mono)] uppercase tracking-wider text-[#0B4DA2] dark:text-[#85A3D6]">
                Step {step} of 4
              </span>
              <span>
                {step === 1 && "Choose capabilities"}
                {step === 2 && "Business stage"}
                {step === 3 && "Investment & pace"}
                {step === 4 && "Summary & send"}
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--bg-secondary)]">
              <motion.div
                animate={{ width: `${progressPct}%` }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="h-full rounded-full bg-gradient-to-r from-[#5B7FC0] via-[#0B4DA2] to-[#163E73]"
              />
            </div>
          </div>

          {submitted ? (
            <div className="py-10 text-center space-y-4">
              <motion.div
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#E8EFF9] dark:bg-[#1B2E4F] text-[#0B4DA2] dark:text-[#85A3D6]"
              >
                <CheckCircle2 className="h-9 w-9" />
              </motion.div>
              <h3 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold">
                Your custom brief is on its way!
              </h3>
              <p className="mx-auto max-w-md text-sm sm:text-base text-[var(--text-secondary)]">
                We received your configuration for{" "}
                <strong>{selectedServices.join(", ")}</strong> and sent a confirmation copy to{" "}
                <strong>{email}</strong>.
              </p>
              <div className="pt-2">
                <Button
                  variant="secondary"
                  size="md"
                  onClick={() => {
                    setSubmitted(false);
                    setStep(1);
                  }}
                >
                  Plan another project
                </Button>
              </div>
            </div>
          ) : (
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6"
                >
                  <h3 className="font-[family-name:var(--font-display)] text-xl sm:text-2xl font-bold">
                    1. Which services are you looking for?
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {services.map((svc) => {
                      const active = selectedServices.includes(svc.title);
                      return (
                        <button
                          key={svc.slug}
                          type="button"
                          onClick={() => toggleService(svc.title)}
                          className={cn(
                            "flex items-center justify-between rounded-2xl border px-4 py-3.5 text-left text-sm font-semibold transition-all cursor-pointer",
                            active
                              ? "border-[#0B4DA2] bg-[#E8EFF9] dark:bg-[#1B2E4F] text-[#0B4DA2] dark:text-white shadow-xs"
                              : "border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-primary)] hover:border-[#0B4DA2]/40"
                          )}
                        >
                          <span>{svc.title}</span>
                          <span
                            className={cn(
                              "flex h-5 w-5 items-center justify-center rounded-full border text-[10px]",
                              active
                                ? "border-[#0B4DA2] bg-[#0B4DA2] text-white"
                                : "border-[var(--border-strong)]"
                            )}
                          >
                            {active ? "✓" : ""}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6"
                >
                  <h3 className="font-[family-name:var(--font-display)] text-xl sm:text-2xl font-bold">
                    2. Where is your business today?
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                    {STAGES.map((item) => {
                      const active = stage === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            playClick();
                            setStage(item.id);
                          }}
                          className={cn(
                            "flex flex-col justify-between rounded-2xl border p-5 text-left transition-all cursor-pointer",
                            active
                              ? "border-[#0B4DA2] bg-[#E8EFF9] dark:bg-[#1B2E4F] shadow-sm"
                              : "border-[var(--border-subtle)] bg-[var(--bg-secondary)] hover:border-[#0B4DA2]/40"
                          )}
                        >
                          <p className="font-[family-name:var(--font-display)] text-base font-bold text-[var(--text-primary)]">
                            {item.id}
                          </p>
                          <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                            {item.desc}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6"
                >
                  <div>
                    <h3 className="font-[family-name:var(--font-display)] text-xl sm:text-2xl font-bold mb-3">
                      3. Estimated budget range
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {BUDGETS.map((b) => (
                        <button
                          key={b}
                          type="button"
                          onClick={() => {
                            playClick();
                            setBudget(b);
                          }}
                          className={cn(
                            "rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition-all cursor-pointer",
                            budget === b
                              ? "border-[#0B4DA2] bg-[#E8EFF9] dark:bg-[#1B2E4F] text-[#0B4DA2] dark:text-white"
                              : "border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-primary)]"
                          )}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-[family-name:var(--font-display)] text-lg font-bold mb-3">
                      Target timeline
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {TIMELINES.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => {
                            playClick();
                            setTimeline(t);
                          }}
                          className={cn(
                            "rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition-all cursor-pointer",
                            timeline === t
                              ? "border-[#0B4DA2] bg-[#E8EFF9] dark:bg-[#1B2E4F] text-[#0B4DA2] dark:text-white"
                              : "border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-primary)]"
                          )}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 4 && (
                <motion.form
                  key="step4"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-5"
                >
                  {/* Summary Pill Strip */}
                  <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 text-xs sm:text-sm space-y-1.5">
                    <div className="flex items-center gap-2 font-semibold text-[#0B4DA2] dark:text-[#85A3D6]">
                      <Sparkles className="h-4 w-4" />
                      Your Brief Summary
                    </div>
                    <p className="text-[var(--text-primary)]">
                      <strong>Focus:</strong> {selectedServices.join(", ") || "None selected"}
                    </p>
                    <p className="text-[var(--text-secondary)]">
                      <strong>Stage:</strong> {stage} · <strong>Budget:</strong> {budget} ·{" "}
                      <strong>Pace:</strong> {timeline}
                    </p>
                  </div>

                  <input
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    className="hidden"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold mb-1.5">Full name *</label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ali Raza"
                        className="h-11 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 text-sm focus:border-[#0B4DA2] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1.5">Email address *</label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="h-11 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 text-sm focus:border-[#0B4DA2] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1.5">Phone / WhatsApp</label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+92 3XX XXXXXXX"
                        className="h-11 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 text-sm focus:border-[#0B4DA2] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1.5">Company / Brand</label>
                      <input
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Your business name"
                        className="h-11 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 text-sm focus:border-[#0B4DA2] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1.5">
                      Optional project notes
                    </label>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Links, goals, or specific questions..."
                      className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3.5 text-sm focus:border-[#0B4DA2] focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <Link
                      href={prefilledContactHref}
                      className="text-xs font-semibold text-[#0B4DA2] dark:text-[#85A3D6] hover:underline underline-offset-4"
                    >
                      Prefer the full contact page with these choices pre-filled? →
                    </Link>

                    <Button type="submit" variant="primary" size="md" disabled={submitting}>
                      {submitting ? "Sending brief..." : "Submit Project Plan"}
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          )}

          {/* Wizard Navigation Footer */}
          {!submitted && (
            <div className="mt-8 flex items-center justify-between border-t border-[var(--border-subtle)] pt-5">
              <button
                type="button"
                disabled={step === 1}
                onClick={() => {
                  playClick();
                  setStep((s) => Math.max(1, s - 1));
                }}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </button>

              {step < 4 && (
                <Button
                  type="button"
                  variant="primary"
                  size="md"
                  onClick={() => {
                    if (step === 1 && selectedServices.length === 0) {
                      pushToast({
                        tone: "error",
                        title: "Select at least one service",
                      });
                      return;
                    }
                    playClick();
                    setStep((s) => Math.min(4, s + 1));
                  }}
                >
                  Continue
                  <ArrowRight className="h-4 w-4" />
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}
