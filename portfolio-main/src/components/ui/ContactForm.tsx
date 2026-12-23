"use client";

import { useState, useRef } from "react";
import { Send, Loader2, CheckCircle2, AlertCircle } from "lucide-react";

const REASON_OPTIONS = [
  { label: "Job Opportunity", apiValue: "Job opportunity" },
  { label: "Freelance Project", apiValue: "Freelance project" },
  { label: "Project Collaboration", apiValue: "Technical collaboration" },
  { label: "Business Inquiry", apiValue: "Recruiter inquiry" },
  { label: "General Inquiry", apiValue: "General inquiry" },
  { label: "Other", apiValue: "General inquiry" },
] as const;

interface ContactFormProps {
  defaultCategory?: string;
}

export function ContactForm({ defaultCategory = "" }: ContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [reason, setReason] = useState<string>(defaultCategory);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const loadedAtRef = useRef<number>(Date.now());

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setError("");
    setSent(false);

    if (name.trim().length < 2) {
      setError("Please enter your full name (at least 2 characters).");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!reason) {
      setError("Please select a reason for contact.");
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

    const mappedCategory =
      REASON_OPTIONS.find((r) => r.label === reason)?.apiValue ??
      "General inquiry";

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          company: company.trim() || undefined,
          category: mappedCategory,
          subject: subject.trim(),
          message: message.trim(),
          website,
          formLoadedAt: loadedAtRef.current,
        }),
      });

      const payload = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
      };

      if (!res.ok || !payload.ok) {
        setError("Unable to send your message. Please try again.");
        return;
      }

      setSent(true);
      setName("");
      setEmail("");
      setCompany("");
      setReason("");
      setSubject("");
      setMessage("");
    } catch {
      setError("Unable to send your message. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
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
            className="mb-1.5 block font-mono text-xs text-[#A4A3A8]"
          >
            Full Name <span className="text-[#F47736]">*</span>
          </label>
          <input
            id="cf-name"
            type="text"
            required
            maxLength={100}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full rounded-xl border border-[#24242B] bg-[#0D0D10] px-3.5 py-2.5 text-sm text-[#F4F2EA] placeholder:text-[#A4A3A8]/60 focus:border-[#F47736] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="cf-email"
            className="mb-1.5 block font-mono text-xs text-[#A4A3A8]"
          >
            Email Address <span className="text-[#F47736]">*</span>
          </label>
          <input
            id="cf-email"
            type="email"
            required
            maxLength={160}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email address"
            className="w-full rounded-xl border border-[#24242B] bg-[#0D0D10] px-3.5 py-2.5 text-sm text-[#F4F2EA] placeholder:text-[#A4A3A8]/60 focus:border-[#F47736] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="cf-company"
            className="mb-1.5 block font-mono text-xs text-[#A4A3A8]"
          >
            Company <span className="text-[#A4A3A8]/70">(optional)</span>
          </label>
          <input
            id="cf-company"
            type="text"
            maxLength={120}
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Company name"
            className="w-full rounded-xl border border-[#24242B] bg-[#0D0D10] px-3.5 py-2.5 text-sm text-[#F4F2EA] placeholder:text-[#A4A3A8]/60 focus:border-[#F47736] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="cf-category"
            className="mb-1.5 block font-mono text-xs text-[#A4A3A8]"
          >
            Reason for Contact <span className="text-[#F47736]">*</span>
          </label>
          <select
            id="cf-category"
            required
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className={`w-full rounded-xl border border-[#24242B] bg-[#0D0D10] px-3.5 py-2.5 text-sm focus:border-[#F47736] focus:outline-none ${
              reason ? "text-[#F4F2EA]" : "text-[#A4A3A8]/60"
            }`}
          >
            <option value="" disabled className="bg-[#0D0D10] text-[#A4A3A8]">
              Select a reason
            </option>
            {REASON_OPTIONS.map((opt) => (
              <option
                key={opt.label}
                value={opt.label}
                className="bg-[#0D0D10] text-[#F4F2EA]"
              >
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="cf-subject"
          className="mb-1.5 block font-mono text-xs text-[#A4A3A8]"
        >
          Subject <span className="text-[#F47736]">*</span>
        </label>
        <input
          id="cf-subject"
          type="text"
          required
          maxLength={150}
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Enter a subject"
          className="w-full rounded-xl border border-[#24242B] bg-[#0D0D10] px-3.5 py-2.5 text-sm text-[#F4F2EA] placeholder:text-[#A4A3A8]/60 focus:border-[#F47736] focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="cf-message"
          className="mb-1.5 block font-mono text-xs text-[#A4A3A8]"
        >
          Message <span className="text-[#F47736]">*</span>
        </label>
        <textarea
          id="cf-message"
          rows={4}
          required
          maxLength={4000}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell me how I can help..."
          className="w-full rounded-xl border border-[#24242B] bg-[#0D0D10] px-3.5 py-2.5 text-sm text-[#F4F2EA] placeholder:text-[#A4A3A8]/60 focus:border-[#F47736] focus:outline-none resize-none"
        />
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-rose-500/35 bg-rose-500/10 p-3 text-xs text-rose-300"
        >
          <AlertCircle size={15} className="shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {sent && (
        <div
          role="status"
          className="flex items-center gap-2.5 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-300"
        >
          <CheckCircle2 size={15} className="shrink-0 text-emerald-400" />
          <p>
            <span className="font-semibold text-emerald-200">
              Message sent successfully!
            </span>{" "}
            Thank you for reaching out. I&apos;ll get back to you soon.
          </p>
        </div>
      )}

      <div className="pt-1">
        <button
          type="submit"
          disabled={submitting}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#F47736] px-6 py-2.5 text-sm font-semibold text-[#0D0D10] hover:opacity-90 disabled:opacity-60 transition-opacity cursor-pointer"
        >
          {submitting ? (
            <>
              <Loader2 size={15} className="animate-spin" />
              Sending message...
            </>
          ) : (
            <>
              <Send size={15} />
              Send Message
            </>
          )}
        </button>
      </div>
    </form>
  );
}
