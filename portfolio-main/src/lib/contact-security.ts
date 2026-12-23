import crypto from "node:crypto";

export const INQUIRY_CATEGORIES = [
  "Job opportunity",
  "Internship opportunity",
  "Recruiter inquiry",
  "Freelance project",
  "Technical collaboration",
  "General inquiry",
] as const;

export type InquiryCategory = (typeof INQUIRY_CATEGORIES)[number];

export interface ContactPayload {
  name: string;
  email: string;
  company?: string;
  category: InquiryCategory;
  subject: string;
  message: string;
  website?: string; // honeypot
  formLoadedAt?: number;
}

const EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;

export function hasHeaderInjection(value: string): boolean {
  return /[\r\n]/.test(value);
}

export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function validateContactPayload(
  raw: unknown
): { ok: true; data: ContactPayload } | { ok: false; error: string; status: number } {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return { ok: false, error: "Invalid request payload.", status: 400 };
  }

  const body = raw as Record<string, unknown>;

  // Honeypot check
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return { ok: false, error: "Submission rejected.", status: 400 };
  }

  // Optional bot timing check (reject instant automated posts < 600ms)
  if (typeof body.formLoadedAt === "number" && body.formLoadedAt > 0) {
    const elapsed = Date.now() - body.formLoadedAt;
    if (elapsed >= 0 && elapsed < 600) {
      return { ok: false, error: "Please take a moment before submitting.", status: 400 };
    }
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const company = typeof body.company === "string" ? body.company.trim() : "";
  const category = typeof body.category === "string" ? body.category.trim() : "";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (name.length < 2 || name.length > 100 || hasHeaderInjection(name)) {
    return { ok: false, error: "Please enter a valid full name (2–100 characters).", status: 400 };
  }

  if (
    email.length < 5 ||
    email.length > 160 ||
    hasHeaderInjection(email) ||
    !EMAIL_REGEX.test(email)
  ) {
    return { ok: false, error: "Please enter a valid email address.", status: 400 };
  }

  if (company.length > 120 || hasHeaderInjection(company)) {
    return { ok: false, error: "Company name must be 120 characters or fewer.", status: 400 };
  }

  if (!INQUIRY_CATEGORIES.includes(category as InquiryCategory)) {
    return { ok: false, error: "Please select a valid inquiry category.", status: 400 };
  }

  if (subject.length < 3 || subject.length > 150 || hasHeaderInjection(subject)) {
    return { ok: false, error: "Please enter a subject (3–150 characters).", status: 400 };
  }

  if (message.length < 10 || message.length > 4000) {
    return { ok: false, error: "Message must be between 10 and 4000 characters.", status: 400 };
  }

  return {
    ok: true,
    data: {
      name,
      email,
      company: company || undefined,
      category: category as InquiryCategory,
      subject,
      message,
    },
  };
}

// In-memory rate limit & duplicate map (augments signed cookie persistence across warm serverless invocations)
const ipWindows = new Map<string, number[]>();
const recentFingerprints = new Map<string, number>();

const RATE_WINDOW_MS = 15 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const DUPLICATE_WINDOW_MS = 10 * 60 * 1000;

export function createSubmissionFingerprint(data: ContactPayload): string {
  return crypto
    .createHash("sha256")
    .update(
      `${data.email.toLowerCase()}|${data.category}|${data.subject}|${data.message}`
    )
    .digest("hex")
    .slice(0, 24);
}

export function checkInMemoryLimits(
  ip: string,
  fingerprint: string
): { allowed: true } | { allowed: false; reason: string; status: number } {
  const now = Date.now();

  const existingDup = recentFingerprints.get(fingerprint);
  if (existingDup && now - existingDup < DUPLICATE_WINDOW_MS) {
    return {
      allowed: false,
      reason: "Duplicate inquiry detected. Your previous message was already received.",
      status: 409,
    };
  }

  const timestamps = (ipWindows.get(ip) ?? []).filter(
    (t) => now - t < RATE_WINDOW_MS
  );
  if (timestamps.length >= MAX_PER_WINDOW) {
    return {
      allowed: false,
      reason: "Too many inquiries sent recently. Please try again in 15 minutes.",
      status: 429,
    };
  }

  return { allowed: true };
}

export function recordInMemorySubmission(ip: string, fingerprint: string): void {
  const now = Date.now();
  const timestamps = (ipWindows.get(ip) ?? []).filter(
    (t) => now - t < RATE_WINDOW_MS
  );
  timestamps.push(now);
  ipWindows.set(ip, timestamps);
  recentFingerprints.set(fingerprint, now);
}

// Signed HTTP-only cookie helpers for serverless persistence across cold starts
const EPHEMERAL_FALLBACK = crypto.randomBytes(32).toString("hex");

function getSigningSecret(): string {
  return crypto
    .createHash("sha256")
    .update(process.env.RESEND_API_KEY || EPHEMERAL_FALLBACK)
    .digest("hex");
}

export interface CookieState {
  timestamps: number[];
  lastFp?: string;
  lastFpAt?: number;
}

export function parseSignedCookie(cookieValue: string | undefined): CookieState {
  if (!cookieValue) return { timestamps: [] };
  const [payloadB64, sig] = cookieValue.split(".");
  if (!payloadB64 || !sig) return { timestamps: [] };

  const expectedSig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(payloadB64)
    .digest("hex");

  if (
    sig.length !== expectedSig.length ||
    !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expectedSig))
  ) {
    return { timestamps: [] };
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(payloadB64, "base64url").toString("utf8")
    ) as CookieState;
    const now = Date.now();
    return {
      timestamps: Array.isArray(parsed.timestamps)
        ? parsed.timestamps.filter((t) => typeof t === "number" && now - t < RATE_WINDOW_MS)
        : [],
      lastFp: parsed.lastFp,
      lastFpAt: parsed.lastFpAt,
    };
  } catch {
    return { timestamps: [] };
  }
}

export function serializeSignedCookie(state: CookieState): string {
  const payloadB64 = Buffer.from(JSON.stringify(state), "utf8").toString("base64url");
  const sig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(payloadB64)
    .digest("hex");
  return `${payloadB64}.${sig}`;
}

export function generateInquiryReferenceId(): string {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const randPart = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `INQ-${datePart}-${randPart}`;
}
