"use client";

import { useState } from "react";
import { Mail, MapPin, Copy, Check, Github, Linkedin, Send, ShieldCheck } from "lucide-react";
import { personalInfo } from "~/data/personal";
import { AnimatedSection } from "~/components/ui/AnimatedSection";
import { SectionHeading } from "~/components/ui/SectionHeading";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [error, setError] = useState("");

  const copyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleComposeMail = (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) return; // Anti-spam honeypot
    if (!name.trim() || !subject.trim() || message.trim().length < 10) {
      setError("Please enter your name, subject, and a message (at least 10 characters).");
      return;
    }
    setError("");
    const mailto = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
      `[Portfolio Inquiry] ${subject.trim()} — ${name.trim()}`
    )}&body=${encodeURIComponent(message.trim())}`;
    window.location.href = mailto;
  };

  const githubUrl =
    personalInfo.socials.find((s) => s.platform === "GitHub")?.url ??
    "https://github.com/Xatyam07";
  const linkedinUrl =
    personalInfo.socials.find((s) => s.platform === "LinkedIn")?.url ??
    "https://www.linkedin.com/in/satyam-mishra-786by4/";

  return (
    <AnimatedSection id="contact">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Engineering Collaboration"
          title="Let's build something meaningful"
          subtitle="Open to Software Engineering, Full Stack, Backend, and AI Engineering opportunities"
        />

        <div className="grid gap-6 md:grid-cols-12">
          {/* Direct Channels */}
          <div className="md:col-span-5 ei-card rounded-2xl p-6 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-400">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                Available for Internships &amp; SDE Roles
              </div>

              <div className="rounded-xl border border-[var(--ei-border)] bg-[var(--ei-bg-primary)]/50 p-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--ei-text-secondary)]">
                  Direct Email
                </p>
                <div className="mt-1.5 flex items-center justify-between gap-2">
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="text-sm font-medium text-[var(--ei-text-primary)] hover:text-[var(--ei-accent-primary)] transition-colors truncate"
                  >
                    {personalInfo.email}
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1 rounded-lg border border-[var(--ei-border)] bg-[var(--ei-bg-secondary)] px-2.5 py-1 font-mono text-[11px] text-[var(--ei-text-secondary)] hover:border-[var(--ei-border-hover)] hover:text-[var(--ei-accent-primary)] cursor-pointer shrink-0"
                  >
                    {copied ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
                    {copied ? "Copied" : "Copy"}
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2.5 text-sm text-[var(--ei-text-secondary)]">
                <MapPin size={16} className="text-[var(--ei-accent-primary)]" />
                <span>{personalInfo.location} &middot; Remote &amp; Relocation Ready</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[var(--ei-border)] bg-[var(--ei-bg-primary)]/50 px-4 py-2.5 text-xs font-medium text-[var(--ei-text-primary)] hover:border-[var(--ei-border-hover)] hover:text-[var(--ei-accent-primary)] transition-colors"
              >
                <Github size={15} />
                GitHub
              </a>
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[var(--ei-border)] bg-[var(--ei-bg-primary)]/50 px-4 py-2.5 text-xs font-medium text-[var(--ei-text-primary)] hover:border-[var(--ei-border-hover)] hover:text-[var(--ei-accent-primary)] transition-colors"
              >
                <Linkedin size={15} />
                LinkedIn
              </a>
            </div>
          </div>

          {/* Validated Email Composer */}
          <form
            onSubmit={handleComposeMail}
            noValidate
            className="md:col-span-7 ei-card rounded-2xl p-6 space-y-4"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-[var(--ei-accent-primary)]">
                COMPOSE DIRECT EMAIL
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--ei-text-secondary)]">
                <ShieldCheck size={12} className="text-emerald-400" />
                Opens your mail client
              </span>
            </div>

            {/* Honeypot */}
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              className="hidden"
              aria-hidden="true"
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-xs text-[var(--ei-text-secondary)]"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="w-full rounded-xl border border-[var(--ei-border)] bg-[var(--ei-bg-primary)]/60 px-3.5 py-2.5 text-sm text-[var(--ei-text-primary)] placeholder:text-[var(--ei-text-secondary)]/50 focus:border-[var(--ei-accent-primary)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block font-mono text-xs text-[var(--ei-text-secondary)]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="SDE Opportunity / Project"
                  className="w-full rounded-xl border border-[var(--ei-border)] bg-[var(--ei-bg-primary)]/60 px-3.5 py-2.5 text-sm text-[var(--ei-text-primary)] placeholder:text-[var(--ei-text-secondary)]/50 focus:border-[var(--ei-accent-primary)] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block font-mono text-xs text-[var(--ei-text-secondary)]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share role details, project scope, or timeline..."
                className="w-full rounded-xl border border-[var(--ei-border)] bg-[var(--ei-bg-primary)]/60 px-3.5 py-2.5 text-sm text-[var(--ei-text-primary)] placeholder:text-[var(--ei-text-secondary)]/50 focus:border-[var(--ei-accent-primary)] focus:outline-none resize-none"
              />
            </div>

            {error && (
              <p role="alert" className="text-xs font-mono text-rose-400">
                {error}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--ei-accent-primary)] px-5 py-2.5 text-sm font-semibold text-[#070B14] transition-opacity hover:opacity-90 cursor-pointer"
              >
                <Send size={15} />
                Open in Mail Client
              </button>

              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--ei-text-secondary)] hover:text-[var(--ei-accent-primary)]"
              >
                <Mail size={14} />
                {personalInfo.email}
              </a>
            </div>
          </form>
        </div>
      </div>
    </AnimatedSection>
  );
}
