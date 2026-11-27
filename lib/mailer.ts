import nodemailer from "nodemailer";
import { siteConfig } from "@/data/site-config";
import { escapeHtml } from "./utils";
import type { UnifiedSubmissionInput } from "./validations";

export function isSmtpConfigured(): boolean {
  return Boolean(
    process.env.SMTP_HOST &&
      process.env.SMTP_PORT &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS &&
      process.env.OWNER_EMAIL
  );
}

function createTransporter() {
  const port = Number(process.env.SMTP_PORT || "465");
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

function buildEmailShell(title: string, badge: string, bodyHtml: string): string {
  return `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:0;background:#F4F7FB;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0A0F1C;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#F4F7FB;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;background:#FFFFFF;border-radius:20px;overflow:hidden;border:1px solid #DCE5F2;box-shadow:0 16px 36px rgba(22,62,115,0.08);">
            <tr>
              <td style="background:linear-gradient(135deg,#0A0F1C 0%,#163E73 100%);padding:28px 32px;color:#FFFFFF;">
                <div style="font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#85A3D6;font-weight:700;margin-bottom:8px;">
                  ${escapeHtml(badge)}
                </div>
                <div style="font-size:22px;font-weight:700;letter-spacing:-0.02em;line-height:1.25;">
                  ${escapeHtml(title)}
                </div>
              </td>
            </tr>
            <tr>
              <td style="padding:28px 32px;font-size:15px;line-height:1.6;color:#253147;">
                ${bodyHtml}
              </td>
            </tr>
            <tr>
              <td style="background:#F4F7FB;padding:18px 32px;border-top:1px solid #E3EBF6;font-size:12px;color:#5D6C85;">
                <strong style="color:#163E73;">ADD Creatives</strong> · ${escapeHtml(siteConfig.address.full)}<br/>
                Phone: ${escapeHtml(siteConfig.phone)} · WhatsApp: ${escapeHtml(siteConfig.whatsappNumber)} · ${escapeHtml(siteConfig.displayUrl)}
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

function buildRowsHtml(rows: Array<[string, string | undefined]>): string {
  const validRows = rows.filter(([, val]) => Boolean(val && val.trim()));
  return `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;margin:18px 0;">
    ${validRows
      .map(
        ([label, val]) => `<tr>
          <td style="padding:10px 12px;border-bottom:1px solid #E9EFF8;width:34%;font-size:13px;font-weight:600;color:#163E73;vertical-align:top;">${escapeHtml(label)}</td>
          <td style="padding:10px 12px;border-bottom:1px solid #E9EFF8;font-size:14px;color:#0A0F1C;vertical-align:top;">${escapeHtml(val || "")}</td>
        </tr>`
      )
      .join("")}
  </table>`;
}

function formatOwnerEmailContent(data: UnifiedSubmissionInput): {
  subject: string;
  html: string;
} {
  const utmSummary = [data.utmSource, data.utmMedium, data.utmCampaign]
    .filter(Boolean)
    .join(" / ");

  if (data.type === "audit") {
    return {
      subject: `[ADD Audit Request] ${data.websiteUrl}`,
      html: buildEmailShell(
        "New Free Website & SEO Audit Request",
        "Audit Lead Magnet",
        `<p style="margin-top:0;">A visitor requested a manual website & SEO audit from the ADD Creatives website.</p>
        ${buildRowsHtml([
          ["Website URL", data.websiteUrl],
          ["Visitor Email", data.email],
          ["Source Page", data.sourcePage],
          ["UTM Attribution", utmSummary || "Direct"],
        ])}`
      ),
    };
  }

  if (data.type === "newsletter") {
    return {
      subject: `[ADD Newsletter] New Subscriber: ${data.email}`,
      html: buildEmailShell(
        "New Newsletter Subscriber",
        "Newsletter Signup",
        `<p style="margin-top:0;">A visitor subscribed to ADD Creatives insights and updates.</p>
        ${buildRowsHtml([
          ["Subscriber Email", data.email],
          ["Source Page", data.sourcePage],
          ["UTM Attribution", utmSummary || "Direct"],
        ])}`
      ),
    };
  }

  if (data.type === "planner") {
    return {
      subject: `[ADD Project Planner] ${data.name} — ${data.services.join(", ")}`,
      html: buildEmailShell(
        `Project Planner Brief from ${data.name}`,
        "Interactive Project Planner",
        `<p style="margin-top:0;">A prospect completed the interactive Project Planner wizard.</p>
        ${buildRowsHtml([
          ["Name", data.name],
          ["Email", data.email],
          ["Phone / WhatsApp", data.phone],
          ["Company", data.company],
          ["Selected Focus", data.services.join(", ")],
          ["Business Stage", data.businessStage],
          ["Budget Range", data.budget],
          ["Target Timeline", data.timeline],
          ["Notes", data.message],
          ["Source Page", data.sourcePage],
          ["UTM Attribution", utmSummary || "Direct"],
        ])}`
      ),
    };
  }

  return {
    subject: `[ADD New Lead] ${data.name} — ${data.services.join(", ")}`,
    html: buildEmailShell(
      `New Project Enquiry from ${data.name}`,
      "Contact Form Lead",
      `<p style="margin-top:0;">You received a new project enquiry through ${escapeHtml(siteConfig.displayUrl)}.</p>
      ${buildRowsHtml([
        ["Name", data.name],
        ["Email", data.email],
        ["Phone / WhatsApp", data.phone],
        ["Company", data.company],
        ["Services", data.services.join(", ")],
        ["Budget Range", data.budget],
        ["Timeline", data.timeline],
        ["Reference / File Link", data.fileLink],
        ["Project Details", data.message],
        ["Source Page", data.sourcePage],
        ["UTM Attribution", utmSummary || "Direct"],
      ])}`
    ),
  };
}

function formatAutoReplyContent(data: UnifiedSubmissionInput): {
  subject: string;
  html: string;
} {
  if (data.type === "audit") {
    return {
      subject: "We received your website & SEO audit request — ADD Creatives",
      html: buildEmailShell(
        "Your audit request is in our queue",
        "ADD Creatives · Lahore",
        `<p style="margin-top:0;">Hi there,</p>
        <p>Thank you for requesting a website & SEO review for <strong>${escapeHtml(data.websiteUrl)}</strong>.</p>
        <p>A strategist from our Lahore team will review your UX clarity, mobile speed, and search basics manually and share actionable recommendations within 1 business day.</p>
        <p>Want to talk sooner? Message us directly on WhatsApp at <a href="${siteConfig.whatsappUrl}" style="color:#0B4DA2;font-weight:600;">${escapeHtml(siteConfig.whatsappNumber)}</a>.</p>
        <p style="margin-bottom:0;">Best,<br/><strong>Team ADD Creatives</strong></p>`
      ),
    };
  }

  if (data.type === "newsletter") {
    return {
      subject: "Welcome to ADD Creatives Insights",
      html: buildEmailShell(
        "Thanks for subscribing",
        "ADD Creatives Editorial",
        `<p style="margin-top:0;">Hello,</p>
        <p>You are subscribed to occasional, zero-fluff notes on web engineering, ecommerce conversion, SEO, and brand craft from our Lahore studio.</p>
        <p style="margin-bottom:0;">Warm regards,<br/><strong>ADD Creatives</strong></p>`
      ),
    };
  }

  const firstName =
    "name" in data && data.name ? data.name.trim().split(/\s+/)[0] : "there";

  return {
    subject: "We received your enquiry — ADD Creatives",
    html: buildEmailShell(
      `Thanks for reaching out, ${firstName}`,
      "Enquiry Received",
      `<p style="margin-top:0;">Hi ${escapeHtml(firstName)},</p>
      <p>Thank you for sharing your goals with ADD Creatives. We have received your brief and our strategy team is reviewing the details.</p>
      <p>We typically reply within 4 working hours (${escapeHtml(siteConfig.workingHours)}). If your project is time-sensitive, feel free to message us directly on <a href="${siteConfig.whatsappUrl}" style="color:#0B4DA2;font-weight:600;">WhatsApp (${escapeHtml(siteConfig.whatsappNumber)})</a>.</p>
      <p style="margin-bottom:0;">Talk soon,<br/><strong>Team ADD Creatives</strong><br/><span style="color:#5D6C85;font-size:13px;">Digital Solutions That Drive Growth</span></p>`
    ),
  };
}

export async function sendLeadEmails(data: UnifiedSubmissionInput): Promise<{
  sent: boolean;
  reason?: string;
}> {
  if (!isSmtpConfigured()) {
    console.warn(
      "[ADD Creatives] SMTP environment variables are not configured yet — email delivery skipped gracefully."
    );
    return { sent: false, reason: "smtp_not_configured" };
  }

  const transporter = createTransporter();
  const fromAddress = process.env.MAIL_FROM || process.env.SMTP_USER!;
  const ownerEmail = process.env.OWNER_EMAIL!;
  const ownerContent = formatOwnerEmailContent(data);
  const autoReplyContent = formatAutoReplyContent(data);

  try {
    await transporter.sendMail({
      from: fromAddress,
      to: ownerEmail,
      replyTo: data.email,
      subject: ownerContent.subject,
      html: ownerContent.html,
    });

    await transporter.sendMail({
      from: fromAddress,
      to: data.email,
      replyTo: ownerEmail,
      subject: autoReplyContent.subject,
      html: autoReplyContent.html,
    });

    return { sent: true };
  } catch (error) {
    console.error("[ADD Creatives] Failed sending SMTP lead emails:", error);
    return { sent: false, reason: "smtp_error" };
  }
}
