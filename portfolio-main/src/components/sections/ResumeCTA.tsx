"use client";

import { useState, useEffect } from "react";
import { FileText, Download, ExternalLink, X } from "lucide-react";
import { personalInfo } from "~/data/personal";
import { AnimatedSection } from "~/components/ui/AnimatedSection";

export function ResumeCTA() {
  const [previewOpen, setPreviewOpen] = useState(false);

  useEffect(() => {
    if (!previewOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreviewOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [previewOpen]);

  return (
    <AnimatedSection className="text-center">
      <div className="mx-auto max-w-4xl ei-card ei-gradient-border rounded-2xl p-8 md:p-12 relative overflow-hidden">
        <div className="relative z-10">
          <span className="font-mono text-xs uppercase tracking-widest text-[var(--ei-accent-primary)]">
            Curriculum Vitae
          </span>
          <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold text-[var(--ei-text-primary)]">
            Inspect or Download My Latest Resume
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm sm:text-base text-[var(--ei-text-secondary)]">
            Updated with my Full Stack Developer experience at VenueVerse,
            DsaStats internship, Wipro TalentNext Java Full Stack certification,
            and latest projects.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setPreviewOpen(true)}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--ei-border)] bg-[var(--ei-bg-primary)]/60 px-6 py-3 text-sm font-medium text-[var(--ei-text-primary)] hover:border-[var(--ei-border-hover)] hover:text-[var(--ei-accent-primary)] transition-colors cursor-pointer"
            >
              <FileText size={16} />
              View Resume
            </button>

            <a
              href={personalInfo.resumeUrl}
              download="Satyam_Mishra_Resume.pdf"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--ei-accent-primary)] px-6 py-3 text-sm font-semibold text-[#070B14] shadow-[0_0_24px_rgba(0,217,255,0.25)] transition-opacity hover:opacity-90"
            >
              <Download size={16} />
              Download Resume
            </a>
          </div>
        </div>
      </div>

      {/* Responsive PDF Preview Modal */}
      {previewOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 sm:p-6 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Satyam Mishra Resume Preview"
          onClick={() => setPreviewOpen(false)}
        >
          <div
            className="flex h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[var(--ei-border)] bg-[#0B1120] text-slate-100 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-800 px-5 py-3.5">
              <span className="font-mono text-xs text-[#00D9FF]">
                Satyam_Mishra_Resume.pdf
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={personalInfo.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/70 px-3 py-1.5 text-xs text-slate-200 hover:border-[#00D9FF]/50"
                >
                  <ExternalLink size={13} />
                  New Tab
                </a>
                <a
                  href={personalInfo.resumeUrl}
                  download="Satyam_Mishra_Resume.pdf"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#00D9FF] px-3 py-1.5 text-xs font-semibold text-[#070B14]"
                >
                  <Download size={13} />
                  Download
                </a>
                <button
                  type="button"
                  onClick={() => setPreviewOpen(false)}
                  aria-label="Close resume preview"
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white cursor-pointer"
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
    </AnimatedSection>
  );
}
