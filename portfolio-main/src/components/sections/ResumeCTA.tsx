"use client";

import { FileText, Download } from "lucide-react";
import { personalInfo } from "~/data/personal";
import { AnimatedSection } from "~/components/ui/AnimatedSection";

export function ResumeCTA() {
  return (
    <AnimatedSection className="text-center">
      <div className="mx-auto max-w-3xl rounded-2xl p-10 md:p-14 bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] relative overflow-hidden">
        {/* Subtle bottom accent glow */}
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-gradient-to-r from-transparent via-red-500/40 to-transparent"
          aria-hidden="true"
        />

        <div className="relative z-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#fafafa]">
            Want to know more<span className="text-red-400">?</span>
          </h2>
          <p className="mt-4 text-[#a1a1aa] text-lg">
            Download my resume for a detailed look at my experience, skills,
            and education.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 text-sm font-medium text-red-400 rounded-lg border border-red-500/25 bg-red-500/[0.06] transition-all duration-300 hover:bg-red-500/10 hover:border-red-500/40 hover:text-red-300"
            >
              <FileText size={18} />
              View Resume
            </a>
            <a
              href={personalInfo.resumeUrl}
              download="Satyam_Mishra_Resume.pdf"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 text-sm font-medium text-white rounded-lg bg-red-500 shadow-lg shadow-red-500/20 transition-all duration-300 hover:bg-red-600"
            >
              <Download size={18} />
              Download Resume
            </a>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
