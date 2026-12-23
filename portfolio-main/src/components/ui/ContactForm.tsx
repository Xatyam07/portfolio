"use client";

import { useState, useRef } from "react";
import { Send, Loader2, CheckCircle2, AlertCircle } from "lucide-react";

const CATEGORIES = [
  "Job opportunity",
  "Internship opportunity",
  "Recruiter inquiry",
  "Freelance project",
  "Technical collaboration",
  "General inquiry",
] as const;

interface ContactFormProps {
  defaultCategory?: (typeof CATEGORIES)[number];
}

export function ContactForm({
  defaultCategory = "Job opportunity",
}: ContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [category, setCategory] = useState<string>(defaultCategory);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const loadedAtRef = useRef<number>(Date.now());

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState<{
    referenceId: string;
    acknowledged: boolean;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess(null);

    if (name.trim().length < 2) {
      setError("Please enter your full name (at least 2 characters).");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    if (subject.trim().length < 3) {
      setError("Please enter a subject (at least 3 characters).");
      return;
    }
    if (message.trim().length < 10 || message.trim().length > 4000) {
      setError("Message must be between 10 and 4000 characters.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          company: company.trim() || undefined,
          category,
          subject: subject.trim(),
          message: message.trim(),
          website,
          formLoadedAt: loadedAtRef.current,
        }),
      });

      const payload = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        referenceId?: string;
        acknowledged?: boolean;
        error?: string;
      };

      if (!res.ok || !payload.ok || !payload.referenceId) {
        setError(
          payload.error ||
            "Unable to send your inquiry right now. Please try again or email xatyammishra07@gmail.com directly."
        );
        return;
      }

      setSuccess({
        referenceId: payload.referenceId,
        acknowledged: Boolean(payload.acknowledged),
      });
      setName("");
      setEmail("");
      setCompany("");
      setSubject("");
      setMessage("");
    } catch {
      setError(
        "Network error while sending your inquiry. Please check your connection and try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="ei-panel rounded-2xl p-6 space-y-4 flex flex-col justify-between"
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-xs text-[var(--ei-cyan)] uppercase tracking-wider">
            Direct Engineering Inquiry
          </p>
          <span className="font-mono text-[11px] text-[#94a3b8]">
            Kanpur, India &middot; Delivered to xatyammishra07@gmail.com
          </span>
        </div>

        {/* Honeypot */}
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          className="hidden"
          aria-hidden="true"
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="cf-name"
              className="mb-1.5 block font-mono text-xs text-[#94a3b8]"
            >
              Full Name <span className="text-[var(--ei-cyan)]">*</span>
            </label>
            <input
              id="cf-name"
              type="text"
              required
              maxLength={100}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Alex Rivera"
              className="w-full rounded-xl border border-[var(--ei-border)] bg-[#050811] px-3.5 py-2.5 text-sm text-[#f8fafc] placeholder:text-[#94a3b8]/50 focus:border-[var(--ei-cyan)] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="cf-email"
              className="mb-1.5 block font-mono text-xs text-[#94a3b8]"
            >
              Email Address <span className="text-[var(--ei-cyan)]">*</span>
            </label>
            <input
              id="cf-email"
              type="email"
              required
              maxLength={160}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="alex@company.com"
              className="w-full rounded-xl border border-[var(--ei-border)] bg-[#050811] px-3.5 py-2.5 text-sm text-[#f8fafc] placeholder:text-[#94a3b8]/50 focus:border-[var(--ei-cyan)] focus:outline-none"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="cf-company"
              className="mb-1.5 block font-mono text-xs text-[#94a3b8]"
            >
              Company / Organization{" "}
              <span className="text-[#94a3b8]/60">(optional)</span>
            </label>
            <input
              id="cf-company"
              type="text"
              maxLength={120}
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Acme Technologies"
              className="w-full rounded-xl border border-[var(--ei-border)] bg-[#050811] px-3.5 py-2.5 text-sm text-[#f8fafc] placeholder:text-[#94a3b8]/50 focus:border-[var(--ei-cyan)] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="cf-category"
              className="mb-1.5 block font-mono text-xs text-[#94a3b8]"
            >
              Inquiry Category <span className="text-[var(--ei-cyan)]">*</span>
            </label>
            <select
              id="cf-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-xl border border-[var(--ei-border)] bg-[#050811] px-3.5 py-2.5 text-sm text-[#f8fafc] focus:border-[var(--ei-cyan)] focus:outline-none"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c} className="bg-[#050811] text-[#f8fafc]">
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="cf-subject"
            className="mb-1.5 block font-mono text-xs text-[#94a3b8]"
          >
            Subject <span className="text-[var(--ei-cyan)]">*</span>
          </label>
          <input
            id="cf-subject"
            type="text"
            required
            maxLength={150}
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Software Engineer Opportunity / Project Discussion"
            className="w-full rounded-xl border border-[var(--ei-border)] bg-[#050811] px-3.5 py-2.5 text-sm text-[#f8fafc] placeholder:text-[#94a3b8]/50 focus:border-[var(--ei-cyan)] focus:outline-none"
          />
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label
              htmlFor="cf-message"
              className="block font-mono text-xs text-[#94a3b8]"
            >
              Message <span className="text-[var(--ei-cyan)]">*</span>
            </label>
            <span className="font-mono text-[10px] text-[#94a3b8]">
              {message.length}/4000
            </span>
          </div>
          <textarea
            id="cf-message"
            rows={4}
            required
            maxLength={4000}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share role details, engineering stack, timeline, or collaboration goals..."
            className="w-full rounded-xl border border-[var(--ei-border)] bg-[#050811] px-3.5 py-2.5 text-sm text-[#f8fafc] placeholder:text-[#94a3b8]/50 focus:border-[var(--ei-cyan)] focus:outline-none resize-none"
          />
        </div>

        {error && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 p-3 text-xs text-rose-300"
          >
            <AlertCircle size={15} className="shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div
            role="status"
            className="flex items-start gap-2.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3.5 text-xs text-emerald-300"
          >
            <CheckCircle2 size={16} className="shrink-0 mt-0.5 text-emerald-400" />
            <div>
              <p className="font-semibold text-emerald-200">
                Inquiry accepted for delivery (Ref: {success.referenceId})
              </p>
              <p className="mt-0.5 text-emerald-300/85">
                {success.acknowledged
                  ? "A confirmation email has also been sent to your inbox."
                  : "Your message has been queued for Satyam Mishra."}
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 rounded-xl bg-[var(--ei-cyan)] px-5 py-2.5 text-sm font-semibold text-[#050811] hover:opacity-90 disabled:opacity-60 cursor-pointer"
        >
          {submitting ? (
            <>
              <Loader2 size={15} className="animate-spin" />
              Sending Inquiry...
            </>
          ) : (
            <>
              <Send size={15} />
              Send Inquiry
            </>
          )}
        </button>
        <span className="font-mono text-[11px] text-[#94a3b8]">
          Secured via Resend API
        </span>
      </div>
    </form>
  );
}
