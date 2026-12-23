import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import {
  checkInMemoryLimits,
  createSubmissionFingerprint,
  generateInquiryReferenceId,
  parseSignedCookie,
  recordInMemorySubmission,
  serializeSignedCookie,
  validateContactPayload,
} from "~/lib/contact-security";
import {
  buildOwnerNotificationEmail,
  buildVisitorAckEmail,
  formatIstTimestamp,
} from "~/lib/email-templates";

const MAX_BODY_BYTES = 16 * 1024;
const RL_COOKIE_NAME = "__satyam_contact_rl";

export async function POST(req: NextRequest) {
  try {
    const contentLength = Number(req.headers.get("content-length") || "0");
    if (contentLength > MAX_BODY_BYTES) {
      return NextResponse.json(
        { error: "Request payload exceeds the maximum allowed size." },
        { status: 413 }
      );
    }

    const rawText = await req.text();
    if (Buffer.byteLength(rawText, "utf8") > MAX_BODY_BYTES) {
      return NextResponse.json(
        { error: "Request payload exceeds the maximum allowed size." },
        { status: 413 }
      );
    }

    let parsedBody: unknown;
    try {
      parsedBody = JSON.parse(rawText);
    } catch {
      return NextResponse.json(
        { error: "Invalid JSON request body." },
        { status: 400 }
      );
    }

    const validation = validateContactPayload(parsedBody);
    if (!validation.ok) {
      return NextResponse.json(
        { error: validation.error },
        { status: validation.status }
      );
    }

    const data = validation.data;
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "unknown";

    const fingerprint = createSubmissionFingerprint(data);

    // 1. Check in-memory limits
    const memCheck = checkInMemoryLimits(ip, fingerprint);
    if (!memCheck.allowed) {
      return NextResponse.json(
        { error: memCheck.reason },
        { status: memCheck.status }
      );
    }

    // 2. Check signed HTTP-only cookie limits (persists across serverless cold starts)
    const cookieState = parseSignedCookie(req.cookies.get(RL_COOKIE_NAME)?.value);
    if (
      cookieState.lastFp === fingerprint &&
      cookieState.lastFpAt &&
      Date.now() - cookieState.lastFpAt < 10 * 60 * 1000
    ) {
      return NextResponse.json(
        { error: "Duplicate inquiry detected. Your previous message was already received." },
        { status: 409 }
      );
    }
    if (cookieState.timestamps.length >= 5) {
      return NextResponse.json(
        { error: "Rate limit reached. Please try again in 15 minutes." },
        { status: 429 }
      );
    }

    // 3. Verify server-side Resend environment configuration (never expose secrets)
    const apiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL || "xatyammishra07@gmail.com";
    const fromEmail =
      process.env.RESEND_FROM_EMAIL || "Satyam Mishra <contact@satyam.site>";

    if (!apiKey) {
      return NextResponse.json(
        { error: "Email service is temporarily unavailable." },
        { status: 503 }
      );
    }

    const resend = new Resend(apiKey);
    const referenceId = generateInquiryReferenceId();
    const submittedAtIst = formatIstTimestamp();

    // 4. Send primary inquiry notification to Satyam (fixed server-controlled recipient)
    const ownerEmail = buildOwnerNotificationEmail(
      data,
      referenceId,
      submittedAtIst
    );

    const primaryRes = await resend.emails.send(
      {
        from: fromEmail,
        to: [toEmail],
        replyTo: data.email,
        subject: ownerEmail.subject,
        html: ownerEmail.html,
        text: ownerEmail.text,
      },
      { idempotencyKey: `owner-${fingerprint}-${Math.floor(Date.now() / 600000)}` }
    );

    if (primaryRes.error || !primaryRes.data?.id) {
      return NextResponse.json(
        {
          error:
            "Unable to dispatch your inquiry right now. Please try emailing directly.",
        },
        { status: 502 }
      );
    }

    // Record submission after primary acceptance
    recordInMemorySubmission(ip, fingerprint);

    // 5. Send automatic acknowledgment to visitor (only after primary accepted; isolated failure)
    let acknowledged = false;
    try {
      const ackEmail = buildVisitorAckEmail(data.name, referenceId);
      const ackRes = await resend.emails.send(
        {
          from: fromEmail,
          to: [data.email],
          replyTo: toEmail,
          subject: ackEmail.subject,
          html: ackEmail.html,
          text: ackEmail.text,
        },
        { idempotencyKey: `ack-${fingerprint}-${Math.floor(Date.now() / 600000)}` }
      );
      acknowledged = Boolean(ackRes.data?.id && !ackRes.error);
    } catch {
      acknowledged = false;
    }

    const updatedCookie = serializeSignedCookie({
      timestamps: [...cookieState.timestamps, Date.now()],
      lastFp: fingerprint,
      lastFpAt: Date.now(),
    });

    const response = NextResponse.json(
      {
        ok: true,
        status: "accepted",
        referenceId,
        messageId: primaryRes.data.id,
        acknowledged,
      },
      { status: 200 }
    );

    response.cookies.set(RL_COOKIE_NAME, updatedCookie, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: 15 * 60,
      path: "/api/contact",
    });

    return response;
  } catch {
    return NextResponse.json(
      { error: "An unexpected error occurred while processing your inquiry." },
      { status: 500 }
    );
  }
}
