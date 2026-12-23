"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Mail, Copy, Check, Github, Linkedin, Download, FileText, Send, X, ExternalLink } from "lucide-react";
import { personalInfo } from "~/data/personal";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    if (!resumeOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setResumeOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [resumeOpen]);

  const copyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !subject.trim() || message.trim().length < 10) {
      setError("Please provide your name, subject, and a message (at least 10 characters).");
      return;
    }
    setError("");
    window.location.href = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
      `[Portfolio] ${subject.trim()} — ${name.trim()}`
    )}&body=${encodeURIComponent(message.trim())}`;
  };

  const githubUrl =
    personalInfo.socials.find((s) => s.platform === "GitHub")?.url ??
    "https://github.com/Xatyam07";
  const linkedinUrl =
    personalInfo.socials.find((s) => s.platform === "LinkedIn")?.url ??
    "https://www.linkedin.com/in/satyam-mishra-786by4/";

  return (
    <section
      id="contact"
      className="py-20 md:py-28 px-4 md:px-6 border-t border-[var(--ei-border)]"
    >
      <div className="mx-auto max-w-7xl space-y-10">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-[var(--ei-cyan)]">
            Executive Profile &amp; Contact
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#f8fafc]">
            Connect &amp; Collaborate
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5 ei-panel rounded-2xl p-6 flex flex-col justify-between gap-6">
            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center sm:items-start gap-5">
              <div className="relative h-36 w-28 shrink-0 overflow-hidden rounded-2xl border border-[var(--ei-cyan)]/35 bg-[#050811] shadow-lg">
                <Image
                  src="/profile/recruiter-formal.webp"
                  alt="Satyam Mishra formal corporate portrait"
                  fill
                  sizes="112px"
                  className="object-cover object-top"
                />
              </div>

              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Open to SDE &amp; Full Stack Roles
                </span>
                <h3 className="mt-2 font-display text-xl font-bold text-[#f8fafc]">
                  Satyam Mishra
                </h3>
                <p className="mt-0.5 font-mono text-xs text-[var(--ei-cyan)]">
                  Software Engineer | Full Stack | AI &amp; Cybersecurity
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#94a3b8]">
                  B.Tech CSE (2027) &middot; Lead Developer of VenueVerse (200+
                  registered users) &middot; Wipro TalentNext Java Full Stack
                  certified.
                </p>
              </div>
            </div>

            <div className="space-y-3 border-t border-[var(--ei-border)] pt-4">
              <div className="flex items-center justify-between gap-2 rounded-xl border border-[var(--ei-border)] bg-[#050811]/70 px-3.5 py-2.5">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="inline-flex items-center gap-2 text-xs font-mono text-[#f8fafc] hover:text-[var(--ei-cyan)] truncate"
                >
                  <Mail size={14} className="text-[var(--ei-cyan)] shrink-0" />
                  {personalInfo.email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email"
                  className="inline-flex items-center gap-1 rounded-lg border border-[var(--ei-border)] px-2.5 py-1 font-mono text-[11px] text-[#94a3b8] hover:text-[#f8fafc] cursor-pointer shrink-0"
                >
                  {copied ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <a
                  href={personalInfo.resumeUrl}
                  download="Satyam_Mishra_Resume.pdf"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[var(--ei-cyan)] px-4 py-2.5 text-xs font-semibold text-[#050811] hover:opacity-90"
                >
                  <Download size={14} />
                  Download Resume
                </a>
                <button
                  type="button"
                  onClick={() => setResumeOpen(true)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[var(--ei-border)] bg-[#050811] px-4 py-2.5 text-xs font-medium text-[#f8fafc] hover:border-[var(--ei-cyan)]/40 cursor-pointer"
                >
                  <FileText size={14} />
                  Preview
                </button>
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="inline-flex items-center justify-center rounded-xl border border-[var(--ei-border)] bg-[#050811] px-3 py-2.5 text-[#94a3b8] hover:text-[#f8fafc]"
                >
                  <Github size={15} />
                </a>
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex items-center justify-center rounded-xl border border-[var(--ei-border)] bg-[#050811] px-3 py-2.5 text-[#94a3b8] hover:text-[#f8fafc]"
                >
                  <Linkedin size={15} />
                </a>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 ei-panel rounded-2xl p-6 space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="font-mono text-xs text-[var(--ei-cyan)] uppercase tracking-wider">
                  Direct Engineering Inquiry
                </p>
                <span className="font-mono text-[11px] text-[#94a3b8]">
                  Kanpur, India &middot; Remote &amp; Relocation Ready
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="exec-name"
                    className="mb-1.5 block font-mono text-xs text-[#94a3b8]"
                  >
                    Your Name
                  </label>
                  <input
                    id="exec-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Hiring Manager / Engineering Lead"
                    className="w-full rounded-xl border border-[var(--ei-border)] bg-[#050811] px-3.5 py-2.5 text-sm text-[#f8fafc] placeholder:text-[#94a3b8]/50 focus:border-[var(--ei-cyan)] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="exec-subject"
                    className="mb-1.5 block font-mono text-xs text-[#94a3b8]"
                  >
                    Subject
                  </label>
                  <input
                    id="exec-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Software Engineer Role / Project"
                    className="w-full rounded-xl border border-[var(--ei-border)] bg-[#050811] px-3.5 py-2.5 text-sm text-[#f8fafc] placeholder:text-[#94a3b8]/50 focus:border-[var(--ei-cyan)] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="exec-msg"
                  className="mb-1.5 block font-mono text-xs text-[#94a3b8]"
                >
                  Message
                </label>
                <textarea
                  id="exec-msg"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share role details, engineering stack, or project scope..."
                  className="w-full rounded-xl border border-[var(--ei-border)] bg-[#050811] px-3.5 py-2.5 text-sm text-[#f8fafc] placeholder:text-[#94a3b8]/50 focus:border-[var(--ei-cyan)] focus:outline-none resize-none"
                />
              </div>

              {error && (
                <p role="alert" className="font-mono text-xs text-rose-400">
                  {error}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--ei-cyan)] px-5 py-2.5 text-sm font-semibold text-[#050811] hover:opacity-90 cursor-pointer"
              >
                <Send size={15} />
                Open in Mail Client
              </button>
              <span className="font-mono text-[11px] text-[#94a3b8]">
                Opens your default email client pre-filled
              </span>
            </div>
          </form>
        </div>
      </div>

      {resumeOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 sm:p-6 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Satyam Mishra Resume Preview"
          onClick={() => setResumeOpen(false)}
        >
          <div
            className="flex h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[var(--ei-border)] bg-[#0b1220]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[var(--ei-border)] px-5 py-3.5">
              <span className="font-mono text-xs text-[var(--ei-cyan)]">
                Satyam_Mishra_Resume.pdf
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={personalInfo.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--ei-border)] px-3 py-1.5 font-mono text-xs text-[#f8fafc]"
                >
                  <ExternalLink size={12} />
                  New Tab
                </a>
                <a
                  href={personalInfo.resumeUrl}
                  download="Satyam_Mishra_Resume.pdf"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--ei-cyan)] px-3 py-1.5 font-mono text-xs font-semibold text-[#050811]"
                >
                  <Download size={12} />
                  Download
                </a>
                <button
                  type="button"
                  onClick={() => setResumeOpen(false)}
                  aria-label="Close resume preview"
                  className="rounded-lg p-1.5 text-[#94a3b8] hover:text-white cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>
            </div>
            <iframe
              src={personalInfo.resumeUrl}
              title="Satyam Mishra Resume PDF"
              className="h-full w-full flex-1 bg-white"
            />
          </div>
        </div>
      )}
    </section>
  );
}

