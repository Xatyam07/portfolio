"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Mail, Copy, Check, Github, Linkedin, Download, FileText, X, ExternalLink, Briefcase } from "lucide-react";
import { personalInfo } from "~/data/personal";
import { ContactForm } from "~/components/ui/ContactForm";
import { usePortfolioMode } from "~/components/providers/ModeProvider";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const { setMode } = usePortfolioMode();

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

  const githubUrl =
    personalInfo.socials.find((s) => s.platform === "GitHub")?.url ??
    "https://github.com/Xatyam07";
  const linkedinUrl =
    personalInfo.socials.find((s) => s.platform === "LinkedIn")?.url ??
    "https://www.linkedin.com/in/satyam-mishra-786by4/";

  return (
    <section
      id="contact"
      className="border-t border-[#f5f2ea]/10 bg-[#0a0a0f] py-24 md:py-32 px-5 md:px-10"
    >
      <div className="mx-auto max-w-7xl space-y-12">
        <div>
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#f59e0b]">
            Work With Me
          </p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-[-0.03em] text-[#f5f2ea]">
            Two ways in. Pick yours.
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 items-stretch">
          {/* Left: For Recruiters + Photo 2 (uncropped, full head/hair/shoulders visible) */}
          <div className="lg:col-span-5 rounded-2xl border border-[#f5f2ea]/12 bg-[#111118] p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#f59e0b]">
                For Recruiters
              </p>

              <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-start gap-5">
                <div className="w-32 sm:w-36 shrink-0 overflow-hidden rounded-xl border border-[#f5f2ea]/15 bg-[#0a0a0f]">
                  <Image
                    src="/profile/recruiter-formal.webp"
                    alt="Satyam Mishra"
                    width={1238}
                    height={1536}
                    sizes="144px"
                    className="w-full h-auto object-contain"
                  />
                </div>

                <div className="space-y-2">
                  <h3 className="font-display text-2xl font-bold text-[#f5f2ea]">
                    {personalInfo.name}
                  </h3>
                  <p className="font-mono text-xs text-[#f59e0b]">
                    {personalInfo.title}
                  </p>
                  <ul className="space-y-1.5 pt-2 text-xs sm:text-sm text-[#f5f2ea]/70">
                    <li>&mdash; Open to full-time and internship roles</li>
                    <li>&mdash; Full-stack, real-time, Android &amp; AI systems</li>
                    <li>&mdash; Lead Developer, VenueVerse &middot; 2027 B.Tech CSE</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="space-y-4 border-t border-[#f5f2ea]/10 pt-5">
              <div className="flex items-center justify-between gap-2 rounded-xl border border-[#f5f2ea]/10 bg-[#0a0a0f] px-3.5 py-2.5">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="inline-flex items-center gap-2 font-mono text-xs text-[#f5f2ea] hover:text-[#f59e0b] truncate"
                >
                  <Mail size={14} className="text-[#f59e0b] shrink-0" />
                  {personalInfo.email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email"
                  className="inline-flex items-center gap-1 rounded-lg border border-[#f5f2ea]/15 px-2.5 py-1 font-mono text-[11px] text-[#f5f2ea]/70 hover:text-[#f5f2ea] cursor-pointer shrink-0"
                >
                  {copied ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <a
                  href={personalInfo.resumeUrl}
                  download="Satyam_Mishra_Resume.pdf"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#f5f2ea] px-5 py-2.5 text-xs font-semibold text-[#0a0a0f] hover:bg-[#f59e0b] transition-colors"
                >
                  <Download size={14} />
                  Download Resume
                </a>
                <button
                  type="button"
                  onClick={() => setResumeOpen(true)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#f5f2ea]/20 px-4 py-2.5 text-xs font-medium text-[#f5f2ea] hover:border-[#f59e0b] cursor-pointer"
                >
                  <FileText size={14} />
                  Preview
                </button>
                <button
                  type="button"
                  onClick={() => setMode("recruiter")}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#f5f2ea]/20 px-4 py-2.5 text-xs font-medium text-[#f5f2ea] hover:border-[#f59e0b] cursor-pointer"
                >
                  <Briefcase size={14} />
                  Recruiter View
                </button>
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#f5f2ea]/20 text-[#f5f2ea]/75 hover:border-[#f59e0b] hover:text-[#f5f2ea]"
                >
                  <Github size={15} />
                </a>
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#f5f2ea]/20 text-[#f5f2ea]/75 hover:border-[#f59e0b] hover:text-[#f5f2ea]"
                >
                  <Linkedin size={15} />
                </a>
              </div>
            </div>
          </div>

          {/* Right: Direct Inquiry Form (Resend API) */}
          <div className="lg:col-span-7 rounded-2xl border border-[#f59e0b]/30 bg-[#111118] p-6 sm:p-8">
            <div className="mb-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#f59e0b]">
                For Collaborators &amp; Teams
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-bold text-[#f5f2ea]">
                Start a conversation &mdash; direct inquiry
              </h3>
            </div>
            <ContactForm />
          </div>
        </div>
      </div>

      {resumeOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Resume PDF Preview"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setResumeOpen(false)}
        >
          <div
            className="flex h-[85vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#f5f2ea]/15 bg-[#111118]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#f5f2ea]/10 px-5 py-3">
              <span className="font-mono text-xs text-[#f5f2ea]">
                Satyam Mishra &mdash; Resume (PDF)
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={personalInfo.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-[#f5f2ea]/20 px-3 py-1 font-mono text-xs text-[#f5f2ea] hover:border-[#f59e0b]"
                >
                  <ExternalLink size={12} />
                  Open Tab
                </a>
                <button
                  type="button"
                  onClick={() => setResumeOpen(false)}
                  aria-label="Close resume preview"
                  className="rounded-lg border border-[#f5f2ea]/15 p-1.5 text-[#f5f2ea]/70 hover:text-[#f5f2ea] cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>
            </div>
            <iframe
              src={personalInfo.resumeUrl}
              title="Satyam Mishra Resume PDF"
              className="h-full w-full bg-white"
            />
          </div>
        </div>
      )}
    </section>
  );
}
