"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { ArrowUpRight, ArrowDown, X, Download, ExternalLink } from "lucide-react";
import { personalInfo } from "~/data/personal";

const MARQUEE_TECHS = [
  "NEXT.JS",
  "TYPESCRIPT",
  "PYTHON",
  "JAVA",
  "KOTLIN",
  "FASTAPI",
  "POSTGRESQL",
  "WEBRTC",
  "WEBSOCKETS",
  "REACT",
  "NODE.JS",
  "DOCKER",
  "FIREBASE",
  "FLUTTER",
];

const PROJECT_TYPES = [
  "Web app",
  "Website",
  "Mobile app",
  "AI / Security",
  "Backend API",
  "Other",
];

const BUDGETS = ["Under ₹25k", "₹25k – ₹1L", "₹1L – ₹3L", "₹3L+", "Not sure yet"];
const TIMELINES = ["ASAP", "1 month", "2–3 months", "Flexible"];

interface ContactFooterProps {
  recruiterImage?: string;
}

export function ContactFooter({
  recruiterImage = "/profile/recruiter-formal.webp",
}: ContactFooterProps) {
  const [projectType, setProjectType] = useState("Web app");
  const [budget, setBudget] = useState("Not sure yet");
  const [timeline, setTimeline] = useState("Flexible");
  const [clientName, setClientName] = useState("");
  const [projectLine, setProjectLine] = useState("");
  const [error, setError] = useState("");
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  useEffect(() => {
    if (!resumeModalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setResumeModalOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [resumeModalOpen]);

  const githubUrl =
    personalInfo.socials.find((s) => s.platform === "GitHub")?.url ??
    "https://github.com/Xatyam07";
  const linkedinUrl =
    personalInfo.socials.find((s) => s.platform === "LinkedIn")?.url ??
    "https://www.linkedin.com/in/satyam-mishra-786by4/";

  const handleSendBrief = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !projectLine.trim()) {
      setError("Please enter your name and a short line about your project.");
      return;
    }
    setError("");
    const subject = `[Project Brief] ${projectType} — ${clientName.trim()}`;
    const body = `Hi Satyam,\n\nName: ${clientName.trim()}\nProject Type: ${projectType}\nBudget: ${budget}\nTimeline: ${timeline}\n\nSummary:\n${projectLine.trim()}\n`;
    window.location.href = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <footer
      id="contact"
      className="relative border-t border-[#f5f2ea]/10 bg-[#0a0a0f]"
    >
      {/* Technology Marquee */}
      <div className="overflow-hidden border-b border-[#f5f2ea]/10 py-6">
        <div className="animate-ref-marquee flex items-center gap-8">
          {[...MARQUEE_TECHS, ...MARQUEE_TECHS].map((tech, idx) => (
            <div key={idx} className="flex items-center gap-8 shrink-0">
              <span className="font-sans text-3xl sm:text-5xl font-bold tracking-tight text-[#f5f2ea]/20 uppercase">
                {tech}
              </span>
              <span className="text-xl text-[#ff5500]/60">&#10022;</span>
            </div>
          ))}
        </div>
      </div>

      {/* Main Footer CTA */}
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
        <h2 className="font-sans text-4xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-bold tracking-tight text-[#f5f2ea] leading-[0.98] max-w-4xl">
          Got a product that should feel alive? Let&apos;s build it.
        </h2>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${personalInfo.email}`}
            className="inline-flex items-center gap-2 rounded-full bg-[#ff5500] px-6 py-3 text-sm font-semibold text-[#0a0a0f] hover:opacity-90 transition-opacity"
          >
            Email me
          </a>
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#f5f2ea]/15 px-5 py-3 text-sm text-[#f5f2ea]/85 hover:border-[#f5f2ea]/40 transition-colors"
          >
            GitHub <ArrowUpRight size={14} />
          </a>
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#f5f2ea]/15 px-5 py-3 text-sm text-[#f5f2ea]/85 hover:border-[#f5f2ea]/40 transition-colors"
          >
            LinkedIn <ArrowUpRight size={14} />
          </a>
        </div>
      </div>

      {/* Work With Me — Two ways in */}
      <section
        id="work-with-me"
        className="mx-auto max-w-6xl px-6 pb-20"
      >
        <p className="font-mono text-[11px] tracking-[0.2em] text-[#ff5500] uppercase">
          WORK WITH ME
        </p>
        <h3 className="mt-2 font-sans text-3xl sm:text-5xl font-bold tracking-tight text-[#f5f2ea]">
          Two ways in. Pick yours.
        </h3>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Left Card: For Recruiters */}
          <div className="lg:col-span-5 rounded-2xl border border-[#f5f2ea]/12 bg-[#0d0d14] p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-4">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-[#f5f2ea]/20 bg-[#0a0a0f]">
                  <Image
                    src={recruiterImage}
                    alt="Satyam Mishra formal portrait"
                    fill
                    sizes="64px"
                    className="object-cover object-top"
                  />
                </div>
                <div>
                  <p className="font-mono text-[11px] tracking-[0.18em] text-[#f5f2ea]/55 uppercase">
                    FOR RECRUITERS
                  </p>
                  <h4 className="mt-1 font-sans text-2xl font-bold text-[#f5f2ea]">
                    Hiring for 2027?
                  </h4>
                </div>
              </div>

              <ul className="mt-6 space-y-2.5 text-sm text-[#f5f2ea]/75">
                <li>&mdash; Open to full-time and internship roles</li>
                <li>&mdash; Full-stack, real-time, Android and AI engineering</li>
                <li>&mdash; On-site or remote &middot; B.Tech CSE, graduating 2027</li>
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={personalInfo.resumeUrl}
                download="Satyam_Mishra_Resume.pdf"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#f5f2ea] px-5 py-2.5 text-xs font-semibold text-[#0a0a0f] hover:opacity-90 transition-opacity"
              >
                Download r&eacute;sum&eacute; <ArrowDown size={13} />
              </a>
              <button
                type="button"
                onClick={() => setResumeModalOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#f5f2ea]/20 px-5 py-2.5 text-xs font-medium text-[#f5f2ea] hover:border-[#ff5500] cursor-pointer"
              >
                Preview r&eacute;sum&eacute;
              </button>
              <a
                href={`mailto:${personalInfo.email}?subject=${encodeURIComponent(
                  "SDE / Internship Role Inquiry"
                )}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#f5f2ea]/20 px-5 py-2.5 text-xs font-medium text-[#f5f2ea]/85 hover:border-[#f5f2ea]/45"
              >
                Email about a role
              </a>
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#f5f2ea]/20 px-5 py-2.5 text-xs font-medium text-[#f5f2ea]/85 hover:border-[#f5f2ea]/45"
              >
                LinkedIn <ArrowUpRight size={13} />
              </a>
            </div>
          </div>

          {/* Right Card: For Clients */}
          <form
            onSubmit={handleSendBrief}
            noValidate
            className="lg:col-span-7 rounded-2xl border border-[#ff5500]/35 bg-[#0d0d14] p-7 space-y-5"
          >
            <div>
              <p className="font-mono text-[11px] tracking-[0.18em] text-[#ff5500] uppercase">
                FOR CLIENTS
              </p>
              <h4 className="mt-2 font-sans text-2xl font-bold text-[#f5f2ea]">
                Start a project &mdash; 30-second brief
              </h4>
            </div>

            <div>
              <p className="font-mono text-[10px] tracking-[0.18em] text-[#f5f2ea]/50 uppercase mb-2">
                WHAT ARE WE BUILDING?
              </p>
              <div className="flex flex-wrap gap-2">
                {PROJECT_TYPES.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setProjectType(type)}
                    className={`rounded-full border px-3.5 py-1.5 text-xs transition-colors cursor-pointer ${
                      projectType === type
                        ? "border-[#ff5500] bg-[#ff5500]/15 text-[#f5f2ea]"
                        : "border-[#f5f2ea]/15 text-[#f5f2ea]/70 hover:border-[#f5f2ea]/35"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="font-mono text-[10px] tracking-[0.18em] text-[#f5f2ea]/50 uppercase mb-2">
                BUDGET
              </p>
              <div className="flex flex-wrap gap-2">
                {BUDGETS.map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setBudget(b)}
                    className={`rounded-full border px-3.5 py-1.5 text-xs transition-colors cursor-pointer ${
                      budget === b
                        ? "border-[#ff5500] bg-[#ff5500]/15 text-[#f5f2ea]"
                        : "border-[#f5f2ea]/15 text-[#f5f2ea]/70 hover:border-[#f5f2ea]/35"
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="font-mono text-[10px] tracking-[0.18em] text-[#f5f2ea]/50 uppercase mb-2">
                TIMELINE
              </p>
              <div className="flex flex-wrap gap-2">
                {TIMELINES.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTimeline(t)}
                    className={`rounded-full border px-3.5 py-1.5 text-xs transition-colors cursor-pointer ${
                      timeline === t
                        ? "border-[#ff5500] bg-[#ff5500]/15 text-[#f5f2ea]"
                        : "border-[#f5f2ea]/15 text-[#f5f2ea]/70 hover:border-[#f5f2ea]/35"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 pt-1">
              <input
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="Your name"
                aria-label="Your name"
                className="rounded-xl border border-[#f5f2ea]/15 bg-[#0a0a0f] px-4 py-2.5 text-sm text-[#f5f2ea] placeholder:text-[#f5f2ea]/35 focus:border-[#ff5500] focus:outline-none"
              />
              <input
                type="text"
                value={projectLine}
                onChange={(e) => setProjectLine(e.target.value)}
                placeholder="One line about the project"
                aria-label="One line about the project"
                className="rounded-xl border border-[#f5f2ea]/15 bg-[#0a0a0f] px-4 py-2.5 text-sm text-[#f5f2ea] placeholder:text-[#f5f2ea]/35 focus:border-[#ff5500] focus:outline-none"
              />
            </div>

            {error && (
              <p role="alert" className="font-mono text-xs text-rose-400">
                {error}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-[#ff5500] px-6 py-2.5 text-xs font-semibold text-[#0a0a0f] hover:opacity-90 transition-opacity cursor-pointer"
              >
                Send brief &rarr;
              </button>
              <span className="font-mono text-[11px] text-[#f5f2ea]/50">
                Opens your email with the brief filled in.
              </span>
            </div>
          </form>
        </div>
      </section>

      {/* Bottom Legal & Location Bar */}
      <div className="border-t border-[#f5f2ea]/10 px-6 py-6 md:px-16">
        <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[11px] tracking-[0.18em] text-[#f5f2ea]/45 uppercase">
          <span>&copy; {new Date().getFullYear()} SATYAM MISHRA</span>
          <span>KANPUR, INDIA</span>
          <span className="inline-flex items-center gap-2">
            END OF LINE <span className="h-1.5 w-1.5 rounded-full bg-[#ff5500]" />
          </span>
        </div>
      </div>

      {/* Responsive Resume PDF Preview Modal */}
      {resumeModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 sm:p-6 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Satyam Mishra Resume Preview"
          onClick={() => setResumeModalOpen(false)}
        >
          <div
            className="flex h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#f5f2ea]/15 bg-[#0a0a0f] text-[#f5f2ea]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#f5f2ea]/10 px-5 py-3.5">
              <span className="font-mono text-xs text-[#ff5500]">
                Satyam_Mishra_Resume.pdf
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={personalInfo.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#f5f2ea]/20 px-3 py-1.5 font-mono text-xs hover:border-[#ff5500]"
                >
                  <ExternalLink size={12} />
                  Open Tab
                </a>
                <a
                  href={personalInfo.resumeUrl}
                  download="Satyam_Mishra_Resume.pdf"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#ff5500] px-3 py-1.5 font-mono text-xs font-semibold text-[#0a0a0f]"
                >
                  <Download size={12} />
                  Download
                </a>
                <button
                  type="button"
                  onClick={() => setResumeModalOpen(false)}
                  aria-label="Close resume preview"
                  className="rounded-lg p-1.5 text-[#f5f2ea]/60 hover:text-white cursor-pointer"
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
    </footer>
  );
}
