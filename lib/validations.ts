import { z } from "zod";
import { sanitizeText } from "./utils";

const cleanString = (max: number) =>
  z.string().transform((val) => sanitizeText(val, max));

export const submissionTypeSchema = z.enum([
  "contact",
  "planner",
  "audit",
  "newsletter",
]);

export type SubmissionType = z.infer<typeof submissionTypeSchema>;

export const contactPayloadSchema = z.object({
  type: z.literal("contact"),
  name: cleanString(120).pipe(z.string().min(2, "Please enter your full name.")),
  email: cleanString(160).pipe(z.string().email("Please enter a valid email address.")),
  phone: cleanString(40).optional().default(""),
  company: cleanString(140).optional().default(""),
  services: z.array(cleanString(80)).min(1, "Please select at least one service."),
  budget: cleanString(80).optional().default("Not specified"),
  timeline: cleanString(80).optional().default("Flexible"),
  message: cleanString(4000).pipe(
    z.string().min(10, "Tell us a little about your project (at least 10 characters).")
  ),
  fileLink: cleanString(500)
    .optional()
    .default("")
    .refine(
      (val) => !val || /^https?:\/\/.+/i.test(val),
      "Optional brief/file link must start with http:// or https://"
    ),
  sourcePage: cleanString(300).optional().default("/contact"),
  utmSource: cleanString(120).optional().default(""),
  utmMedium: cleanString(120).optional().default(""),
  utmCampaign: cleanString(120).optional().default(""),
  websiteUrlHoneypot: z.string().optional().default(""),
});

export const plannerPayloadSchema = z.object({
  type: z.literal("planner"),
  name: cleanString(120).pipe(z.string().min(2, "Please enter your name.")),
  email: cleanString(160).pipe(z.string().email("Please enter a valid email address.")),
  phone: cleanString(40).optional().default(""),
  company: cleanString(140).optional().default(""),
  services: z.array(cleanString(80)).min(1, "Select at least one focus area."),
  businessStage: cleanString(100).pipe(z.string().min(2)),
  budget: cleanString(80).pipe(z.string().min(2)),
  timeline: cleanString(80).pipe(z.string().min(2)),
  message: cleanString(3000).optional().default(""),
  sourcePage: cleanString(300).optional().default("/#project-planner"),
  utmSource: cleanString(120).optional().default(""),
  utmMedium: cleanString(120).optional().default(""),
  utmCampaign: cleanString(120).optional().default(""),
  websiteUrlHoneypot: z.string().optional().default(""),
});

export const auditPayloadSchema = z.object({
  type: z.literal("audit"),
  websiteUrl: cleanString(400)
    .pipe(z.string().min(4, "Please enter your website URL."))
    .transform((val) => (/^https?:\/\//i.test(val) ? val : `https://${val}`))
    .refine((val) => {
      try {
        const parsed = new URL(val);
        return Boolean(parsed.hostname && parsed.hostname.includes("."));
      } catch {
        return false;
      }
    }, "Please enter a valid domain or website URL."),
  email: cleanString(160).pipe(z.string().email("Please enter a valid email address.")),
  sourcePage: cleanString(300).optional().default("/#audit-magnet"),
  utmSource: cleanString(120).optional().default(""),
  utmMedium: cleanString(120).optional().default(""),
  utmCampaign: cleanString(120).optional().default(""),
  websiteUrlHoneypot: z.string().optional().default(""),
});

export const newsletterPayloadSchema = z.object({
  type: z.literal("newsletter"),
  email: cleanString(160).pipe(z.string().email("Please enter a valid email address.")),
  sourcePage: cleanString(300).optional().default("/"),
  utmSource: cleanString(120).optional().default(""),
  utmMedium: cleanString(120).optional().default(""),
  utmCampaign: cleanString(120).optional().default(""),
  websiteUrlHoneypot: z.string().optional().default(""),
});

export const unifiedSubmissionSchema = z.discriminatedUnion("type", [
  contactPayloadSchema,
  plannerPayloadSchema,
  auditPayloadSchema,
  newsletterPayloadSchema,
]);

export type UnifiedSubmissionInput = z.infer<typeof unifiedSubmissionSchema>;
export type ContactFormValues = z.input<typeof contactPayloadSchema>;
export type ContactFormInput = z.infer<typeof contactPayloadSchema>;
export type PlannerFormInput = z.infer<typeof plannerPayloadSchema>;
export type AuditFormInput = z.infer<typeof auditPayloadSchema>;
export type NewsletterFormInput = z.infer<typeof newsletterPayloadSchema>;
