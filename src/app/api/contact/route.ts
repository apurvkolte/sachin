/**
 * POST /api/contact
 * Receives the contact form, validates it, then sends:
 *   1. a notification email to Sachin (CONTACT_TO)
 *   2. a "thank you" auto-reply to the visitor (only if they entered an email)
 *
 * Spam protection: honeypot field + simple per-IP rate limit.
 */
import { NextResponse, type NextRequest } from "next/server";
import { cleanPayload, validateContact, type ContactPayload } from "@/lib/contact";
import { adminEnquiryEmail, customerThankYouEmail } from "@/lib/email/templates";
import { getTransporter, mailConfig } from "@/lib/email/mailer";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// ── Rate limit: max 5 submissions per IP every 10 minutes (in-memory, per server instance)
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear(); // keep memory bounded
  return recent.length > MAX_PER_WINDOW;
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ ok: false, error: "Too many requests. Please try again in a few minutes or call us." }, { status: 429 });
  }

  let raw: Partial<ContactPayload>;
  try {
    raw = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const data = cleanPayload(raw);

  // Honeypot filled → silently pretend success so bots don't retry
  if (data.company) return NextResponse.json({ ok: true });

  const errors = validateContact(data);
  if (Object.keys(errors).length) {
    return NextResponse.json({ ok: false, error: "Please check the highlighted fields.", errors }, { status: 422 });
  }

  const cfg = mailConfig();
  if (!cfg.configured) {
    console.error("[contact] SMTP is not configured – set SMTP_HOST, SMTP_USER and SMTP_PASS.");
    return NextResponse.json({ ok: false, error: "Email is temporarily unavailable. Please call or WhatsApp us." }, { status: 500 });
  }

  const transporter = getTransporter();

  try {
    // 1) Notification to Sachin (must succeed)
    const admin = adminEnquiryEmail(data);
    await transporter.sendMail({
      from: cfg.from,
      to: cfg.to,
      replyTo: data.email ? `"${data.name.replace(/"/g, "")}" <${data.email}>` : undefined,
      subject: admin.subject,
      html: admin.html,
      text: admin.text,
    });

    // 2) Auto-reply to the visitor (best effort – never fails the request)
    if (data.email) {
      const thanks = customerThankYouEmail(data);
      transporter
        .sendMail({ from: cfg.from, to: data.email, replyTo: cfg.to, subject: thanks.subject, html: thanks.html, text: thanks.text })
        .catch((err) => console.error("[contact] auto-reply failed:", err?.message || err));
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] send failed:", err instanceof Error ? err.message : err);
    return NextResponse.json({ ok: false, error: "We couldn't send your message right now. Please call or WhatsApp us." }, { status: 502 });
  }
}
