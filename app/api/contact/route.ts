import { NextRequest, NextResponse } from "next/server";
import { unifiedSubmissionSchema } from "@/lib/validations";
import { checkRateLimit } from "@/lib/rate-limit";
import { saveLeadToFirestore } from "@/lib/firebaseAdmin";
import { sendLeadEmails } from "@/lib/mailer";

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return request.headers.get("x-real-ip") || "unknown";
}

export async function POST(request: NextRequest) {
  try {
    const ip = getClientIp(request);
    const rate = checkRateLimit(ip);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          ok: false,
          error: "Too many submissions in a short window. Please wait a few minutes or chat on WhatsApp.",
        },
        {
          status: 429,
          headers: { "Retry-After": String(rate.retryAfterSeconds) },
        }
      );
    }

    const body = await request.json();
    const parsed = unifiedSubmissionSchema.safeParse(body);

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return NextResponse.json(
        {
          ok: false,
          error: firstIssue?.message || "Please check the highlighted fields and try again.",
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;

    // Honeypot check: silently succeed so automated bots receive no signal.
    if (data.websiteUrlHoneypot && data.websiteUrlHoneypot.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        message: "Received.",
      });
    }

    const { websiteUrlHoneypot: _ignored, ...cleanPayload } = data;
    void _ignored;

    const [firestoreResult, emailResult] = await Promise.all([
      saveLeadToFirestore(cleanPayload),
      sendLeadEmails(data),
    ]);

    return NextResponse.json({
      ok: true,
      type: data.type,
      storedInFirestore: firestoreResult.saved,
      collection: firestoreResult.collection,
      emailDispatched: emailResult.sent,
      message:
        data.type === "newsletter"
          ? "Thanks for subscribing to ADD Creatives insights."
          : data.type === "audit"
            ? "Audit request received! We will review your site and reply within 1 business day."
            : "Thank you! Your project enquiry has been received by our Lahore team.",
    });
  } catch (error) {
    console.error("[ADD Creatives] /api/contact error:", error);
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to process your request right now. Please try WhatsApp or email info@addcreatives.com directly.",
      },
      { status: 500 }
    );
  }
}
