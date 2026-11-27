"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import { services } from "@/data/services";
import { useSound } from "@/hooks/useSound";
import {
  contactPayloadSchema,
  type ContactFormInput,
  type ContactFormValues,
} from "@/lib/validations";
import { cn } from "@/lib/utils";

const BUDGET_OPTIONS = [
  "Not decided yet",
  "Under PKR 150K / $500",
  "PKR 150K – 400K / $500 – $1.5K",
  "PKR 400K – 1M / $1.5K – $4K",
  "PKR 1M+ / $4K+ Custom",
];

const TIMELINE_OPTIONS = [
  "ASAP (2 – 4 weeks)",
  "Standard (1 – 2 months)",
  "Flexible (2 – 3+ months)",
];

export function ContactForm() {
  const searchParams = useSearchParams();
  const { pushToast } = useToast();
  const { playClick, playSuccess } = useSound();
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    control,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues, unknown, ContactFormInput>({
    resolver: zodResolver(contactPayloadSchema),
    defaultValues: {
      type: "contact",
      name: "",
      email: "",
      phone: "",
      company: "",
      services: ["Web Design & Development"],
      budget: BUDGET_OPTIONS[0],
      timeline: TIMELINE_OPTIONS[1],
      message: "",
      fileLink: "",
      sourcePage: "/contact",
      utmSource: "",
      utmMedium: "",
      utmCampaign: "",
      websiteUrlHoneypot: "",
    },
  });

  const selectedServices = useWatch({ control, name: "services" });

  // Pre-fill from Interactive Project Planner or UTM query parameters
  useEffect(() => {
    const servicesParam = searchParams.get("services");
    const budgetParam = searchParams.get("budget");
    const timelineParam = searchParams.get("timeline");
    const stageParam = searchParams.get("stage");

    if (servicesParam) {
      const list = servicesParam
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      if (list.length > 0) setValue("services", list);
    }
    if (budgetParam) setValue("budget", budgetParam);
    if (timelineParam) setValue("timeline", timelineParam);
    if (stageParam) {
      setValue("message", `Business stage: ${stageParam}\n`);
    }

    const utmSource = searchParams.get("utm_source") || "";
    const utmMedium = searchParams.get("utm_medium") || "";
    const utmCampaign = searchParams.get("utm_campaign") || "";
    if (utmSource) setValue("utmSource", utmSource);
    if (utmMedium) setValue("utmMedium", utmMedium);
    if (utmCampaign) setValue("utmCampaign", utmCampaign);
  }, [searchParams, setValue]);

  const toggleService = (title: string) => {
    playClick();
    const current = selectedServices || [];
    const next = current.includes(title)
      ? current.filter((item) => item !== title)
      : [...current, title];
    setValue("services", next, { shouldValidate: true });
  };

  const onSubmit = async (values: ContactFormInput) => {
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const json = await res.json();

      if (!res.ok || !json.ok) {
        pushToast({
          tone: "error",
          title: "Could not send message",
          description: json.error || "Please review the fields below.",
        });
        return;
      }

      playSuccess();
      setSubmitted(true);
      pushToast({
        tone: "success",
        title: "Enquiry received!",
        description: "We sent a confirmation email and will reply shortly.",
      });
    } catch {
      pushToast({
        tone: "error",
        title: "Network issue",
        description: "Please try again or chat directly on WhatsApp.",
      });
    }
  };

  if (submitted) {
    return (
      <div className="rounded-[28px] border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-8 sm:p-12 text-center shadow-xl">
        <motion.div
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#E8EFF9] dark:bg-[#1B2E4F] text-[#0B4DA2] dark:text-[#85A3D6]"
        >
          <CheckCircle2 className="h-9 w-9" />
        </motion.div>
        <h3 className="mt-5 font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold">
          Thanks! Your brief is with our team.
        </h3>
        <p className="mx-auto mt-3 max-w-md text-sm sm:text-base text-[var(--text-secondary)]">
          We typically reply within 4 working hours during Lahore studio hours (Mon – Sat). An
          acknowledgment has also been dispatched to your inbox.
        </p>
        <div className="mt-6">
          <Button
            variant="secondary"
            size="md"
            onClick={() => {
              reset();
              setSubmitted(false);
            }}
          >
            Send another enquiry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-[28px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 sm:p-9 shadow-[0_24px_60px_-20px_rgba(22,62,115,0.12)] space-y-6"
    >
      {/* Honeypot trap */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        {...register("websiteUrlHoneypot")}
        className="hidden"
      />

      {/* Multi-Select Services */}
      <div>
        <label className="block text-sm font-semibold text-[var(--text-primary)] mb-2.5">
          What would you like help with? *
        </label>
        <div className="flex flex-wrap gap-2">
          {services.map((svc) => {
            const active = selectedServices?.includes(svc.title);
            return (
              <button
                key={svc.slug}
                type="button"
                onClick={() => toggleService(svc.title)}
                className={cn(
                  "rounded-full border px-3.5 py-2 text-xs sm:text-sm font-medium transition-all cursor-pointer",
                  active
                    ? "border-[#0B4DA2] bg-[#0B4DA2] text-white shadow-xs"
                    : "border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:border-[#0B4DA2]/40 hover:text-[var(--text-primary)]"
                )}
              >
                {svc.title}
              </button>
            );
          })}
        </div>
        {errors.services && (
          <p className="mt-1.5 text-xs text-rose-500">{errors.services.message}</p>
        )}
      </div>

      {/* Contact Fields */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="c-name" className="block text-xs font-semibold mb-1.5">
            Full name *
          </label>
          <input
            id="c-name"
            type="text"
            {...register("name")}
            placeholder="Your full name"
            className="h-12 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 text-sm focus:border-[#0B4DA2] focus:outline-none"
          />
          {errors.name && <p className="mt-1 text-xs text-rose-500">{errors.name.message}</p>}
        </div>

        <div>
          <label htmlFor="c-email" className="block text-xs font-semibold mb-1.5">
            Email address *
          </label>
          <input
            id="c-email"
            type="email"
            {...register("email")}
            placeholder="you@company.com"
            className="h-12 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 text-sm focus:border-[#0B4DA2] focus:outline-none"
          />
          {errors.email && <p className="mt-1 text-xs text-rose-500">{errors.email.message}</p>}
        </div>

        <div>
          <label htmlFor="c-phone" className="block text-xs font-semibold mb-1.5">
            Phone / WhatsApp
          </label>
          <input
            id="c-phone"
            type="tel"
            {...register("phone")}
            placeholder="+92 3XX XXXXXXX"
            className="h-12 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 text-sm focus:border-[#0B4DA2] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="c-company" className="block text-xs font-semibold mb-1.5">
            Company / Brand
          </label>
          <input
            id="c-company"
            type="text"
            {...register("company")}
            placeholder="Company name"
            className="h-12 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 text-sm focus:border-[#0B4DA2] focus:outline-none"
          />
        </div>
      </div>

      {/* Budget & Timeline */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="c-budget" className="block text-xs font-semibold mb-1.5">
            Estimated budget range
          </label>
          <select
            id="c-budget"
            {...register("budget")}
            className="h-12 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 text-sm focus:border-[#0B4DA2] focus:outline-none"
          >
            {BUDGET_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="c-timeline" className="block text-xs font-semibold mb-1.5">
            Target timeline
          </label>
          <select
            id="c-timeline"
            {...register("timeline")}
            className="h-12 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 text-sm focus:border-[#0B4DA2] focus:outline-none"
          >
            {TIMELINE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Message & Optional File Link */}
      <div>
        <label htmlFor="c-message" className="block text-xs font-semibold mb-1.5">
          Project details &amp; goals *
        </label>
        <textarea
          id="c-message"
          rows={4}
          {...register("message")}
          placeholder="Tell us what you are building, key challenges, or reference links..."
          className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 text-sm focus:border-[#0B4DA2] focus:outline-none"
        />
        {errors.message && <p className="mt-1 text-xs text-rose-500">{errors.message.message}</p>}
      </div>

      <div>
        <label htmlFor="c-file" className="block text-xs font-semibold mb-1.5">
          Optional brief / Drive / Figma link
        </label>
        <input
          id="c-file"
          type="url"
          {...register("fileLink")}
          placeholder="https://drive.google.com/..."
          className="h-12 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 text-sm focus:border-[#0B4DA2] focus:outline-none"
        />
        {errors.fileLink && <p className="mt-1 text-xs text-rose-500">{errors.fileLink.message}</p>}
      </div>

      <Button type="submit" variant="primary" size="lg" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending brief...
          </>
        ) : (
          <>
            Send Project Enquiry
            <ArrowRight className="h-4 w-4" />
          </>
        )}
      </Button>
    </form>
  );
}
