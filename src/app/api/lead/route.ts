import { NextResponse } from "next/server";
import { leadPayloadSchema } from "@/lib/validation/lead";

const LEAD_TO_EMAIL = process.env.LEAD_TO_EMAIL || "krithiksafetynets26@gmail.com";

const rateLimitMap = new Map<string, number[]>();
const RATE_LIMIT_WINDOW_MS = 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;

function sanitizeString(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;")
    .replace(/\//g, "&#x2F;");
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return request.headers.get("x-real-ip") || "unknown-ip";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = rateLimitMap.get(ip) || [];
  const recent = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
    rateLimitMap.set(ip, recent);
    return true;
  }
  recent.push(now);
  rateLimitMap.set(ip, recent);
  return false;
}

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please wait a minute or call +91 81435 03715." },
        { status: 429 }
      );
    }

    let rawBody: unknown;
    try {
      rawBody = await request.json();
    } catch {
      return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
    }

    const parsed = leadPayloadSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Invalid form submission.",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    // Honeypot check: reject automated bot submissions
    if (parsed.data.botfield && parsed.data.botfield.trim().length > 0) {
      return NextResponse.json({ error: "Submission rejected." }, { status: 400 });
    }

    const resendKey = process.env.RESEND_API_KEY?.trim();
    const leadFromEmail = process.env.LEAD_FROM_EMAIL?.trim();
    const smtpHost = process.env.SMTP_HOST?.trim();
    const smtpUser = process.env.SMTP_USER?.trim();
    const smtpPass = process.env.SMTP_PASS?.trim();

    const hasResend = Boolean(resendKey && leadFromEmail);
    const hasSmtp = Boolean(smtpHost && smtpUser && smtpPass);

    if (!hasResend && !hasSmtp) {
      return NextResponse.json(
        {
          error: "Lead email delivery is not configured yet. Please call or WhatsApp us.",
        },
        { status: 503 }
      );
    }

    const name = sanitizeString(parsed.data.name);
    const phone = sanitizeString(parsed.data.phone);
    const location = sanitizeString(parsed.data.location);
    const service = sanitizeString(parsed.data.service);
    const message = parsed.data.message ? sanitizeString(parsed.data.message) : "";
    const attr = parsed.data.attribution;

    if (hasResend && resendKey && leadFromEmail) {
      const emailHtml = `
        <h2>New Site Visit Inquiry — Krithik Safety Nets &amp; Invisible Grills</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Mobile:</strong> +91 ${phone}</p>
        <p><strong>Location:</strong> ${location}</p>
        <p><strong>Service:</strong> ${service}</p>
        <p><strong>Notes:</strong> ${message || "None"}</p>
        ${
          attr
            ? `<hr /><p><strong>Attribution:</strong> ${sanitizeString(JSON.stringify(attr))}</p>`
            : ""
        }
      `;

      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: leadFromEmail,
          to: [LEAD_TO_EMAIL],
          subject: `New Inquiry: ${service} (${location}) - ${name}`,
          html: emailHtml,
        }),
      });

      if (!resendRes.ok) {
        return NextResponse.json(
          { error: "Unable to deliver inquiry email right now. Please call or WhatsApp us." },
          { status: 503 }
        );
      }

      return NextResponse.json({
        success: true,
        message: "Inquiry delivered successfully.",
      });
    }

    // SMTP configuration requires an SMTP transport library when Resend is not used
    return NextResponse.json(
      {
        error: "SMTP transport is not enabled in this build. Please call or WhatsApp us.",
      },
      { status: 503 }
    );
  } catch (error) {
    console.error("Lead API error:", error);
    return NextResponse.json(
      { error: "Unable to process request. Please call or WhatsApp us." },
      { status: 500 }
    );
  }
}
