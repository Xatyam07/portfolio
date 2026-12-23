"use client";

import Image from "next/image";
import { Download, Mail, Github, Linkedin, ExternalLink, GraduationCap, Briefcase, Award } from "lucide-react";
import { personalInfo } from "~/data/personal";
import { projects } from "~/data/projects";
import { experiences } from "~/data/experience";
import { certificates } from "~/data/certificates";
import { skillCategories } from "~/data/skills";
import { usePortfolioMode } from "~/components/providers/ModeProvider";
import { ContactForm } from "~/components/ui/ContactForm";

export function RecruiterModeView() {
  const { setMode } = usePortfolioMode();
  const githubUrl =
    personalInfo.socials.find((s) => s.platform === "GitHub")?.url ??
    "https://github.com/Xatyam07";
  const linkedinUrl =
    personalInfo.socials.find((s) => s.platform === "LinkedIn")?.url ??
    "https://www.linkedin.com/in/satyam-mishra-786by4/";

  return (
    <div className="pt-24 pb-20 px-4 md:px-6 bg-[#0a0a0f] min-h-screen">
      <div className="mx-auto max-w-6xl space-y-10">
        {/* Top Executive Summary Card with Photo 2 */}
        <div className="ei-panel rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <div className="w-28 shrink-0 overflow-hidden rounded-xl border border-[#f5f2ea]/15 bg-[#0a0a0f]">
              <Image
                src="/profile/recruiter-formal.webp"
                alt="Satyam Mishra"
                width={1238}
                height={1536}
                priority
                sizes="112px"
                className="w-full h-auto object-contain"
              />
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-400">
                  Recruiter Fast-Track View
                </span>
                <span className="font-mono text-[11px] text-[#94a3b8]">
                  Kanpur, India &middot; 2027 B.Tech CSE
                </span>
              </div>
              <h1 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#f8fafc]">
                Satyam Mishra
              </h1>
              <p className="font-mono text-xs sm:text-sm text-[var(--ei-cyan)]">
                Software Engineer | Full Stack Developer | AI &amp; Cybersecurity
              </p>
              <p className="mt-2 max-w-2xl text-sm text-[#94a3b8]">
                {personalInfo.bio}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5 shrink-0">
            <a
              href={personalInfo.resumeUrl}
              download="Satyam_Mishra_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--ei-cyan)] px-4 py-2.5 text-xs font-semibold text-[#050811]"
            >
              <Download size={14} />
              Download Resume
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--ei-border)] bg-[#050811] px-4 py-2.5 text-xs text-[#f8fafc]"
            >
              <Mail size={14} />
              Email
            </a>
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex items-center rounded-xl border border-[var(--ei-border)] bg-[#050811] px-3 py-2.5 text-[#94a3b8] hover:text-[#f8fafc]"
            >
              <Github size={15} />
            </a>
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex items-center rounded-xl border border-[var(--ei-border)] bg-[#050811] px-3 py-2.5 text-[#94a3b8] hover:text-[#f8fafc]"
            >
              <Linkedin size={15} />
            </a>
            <button
              type="button"
              onClick={() => setMode("immersive")}
              className="rounded-xl border border-[var(--ei-cyan)]/35 px-3 py-2.5 font-mono text-[11px] text-[var(--ei-cyan)] cursor-pointer"
            >
              Switch to Immersive
            </button>
          </div>
        </div>

        {/* Key Verified Numbers */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: "VenueVerse Users (Free)", value: "200+" },
            { label: "DSA Problems Solved", value: "300+" },
            { label: "Shipped Projects", value: String(projects.length) },
            { label: "Verified Certifications", value: String(certificates.length) },
          ].map((m) => (
            <div key={m.label} className="ei-panel rounded-xl p-4">
              <p className="font-display text-2xl font-bold text-[var(--ei-cyan)]">
                {m.value}
              </p>
              <p className="mt-1 font-mono text-[11px] text-[#94a3b8]">
                {m.label}
              </p>
            </div>
          ))}
        </div>

        {/* Education & Technical Skills */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5 ei-panel rounded-2xl p-6 space-y-4">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-[#f8fafc]">
              <GraduationCap size={18} className="text-[var(--ei-cyan)]" />
              Education
            </h2>
            <div className="space-y-3 text-sm">
              <div className="border-l-2 border-[var(--ei-cyan)] pl-3">
                <p className="font-semibold text-[#f8fafc]">
                  Pranveer Singh Institute of Technology, Kanpur
                </p>
                <p className="text-xs text-[var(--ei-cyan)]">
                  B.Tech in Computer Science Engineering &middot; GPA: 7.2
                </p>
                <p className="font-mono text-[11px] text-[#94a3b8]">
                  Oct 2023 &ndash; Present (2027)
                </p>
              </div>
              <div className="border-l-2 border-[#6366f1] pl-3">
                <p className="font-semibold text-[#f8fafc]">
                  S.R. Education Centre, Kanpur
                </p>
                <p className="font-mono text-xs text-[#94a3b8]">
                  CISCE Intermediate: 66.7% (2022) &middot; High School: 81.5% (2020)
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 ei-panel rounded-2xl p-6 space-y-3">
            <h2 className="font-display text-lg font-bold text-[#f8fafc]">
              Technical Skills
            </h2>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {skillCategories.slice(0, 6).map((cat) => (
                <div key={cat.category} className="rounded-xl border border-[var(--ei-border)] bg-[#050811]/60 p-3">
                  <p className="font-mono text-[11px] text-[var(--ei-cyan)]">
                    {cat.category}
                  </p>
                  <p className="mt-1 text-xs text-[#94a3b8]">
                    {cat.skills.map((s) => s.name).join(", ")}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Experience */}
        <div className="ei-panel rounded-2xl p-6 space-y-4">
          <h2 className="flex items-center gap-2 font-display text-lg font-bold text-[#f8fafc]">
            <Briefcase size={18} className="text-[var(--ei-cyan)]" />
            Experience ({experiences.length})
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {experiences.slice(0, 6).map((exp, i) => (
              <div
                key={`${exp.company}-${i}`}
                className="rounded-xl border border-[var(--ei-border)] bg-[#050811]/60 p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-bold text-[#f8fafc]">
                    {exp.role} &mdash;{" "}
                    <span className="text-[var(--ei-cyan)]">{exp.company}</span>
                  </p>
                  <span className="font-mono text-[10px] text-[#94a3b8]">
                    {exp.period}
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-[#94a3b8]">
                  {exp.achievements[0]}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Projects & Certifications */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7 ei-panel rounded-2xl p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-[#f8fafc]">
              Key Projects ({projects.length})
            </h2>
            <div className="space-y-3">
              {projects.map((p) => {
                const href = p.liveUrl ?? p.websiteUrl ?? p.githubUrl;
                return (
                  <div
                    key={p.id}
                    className="rounded-xl border border-[var(--ei-border)] bg-[#050811]/60 p-4 flex items-start justify-between gap-3"
                  >
                    <div>
                      <p className="text-sm font-bold text-[#f8fafc]">
                        {p.title}{" "}
                        {p.id === "venueverse" && (
                          <span className="ml-2 rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] text-emerald-400">
                            200+ Users
                          </span>
                        )}
                      </p>
                      <p className="mt-1 text-xs text-[#94a3b8] line-clamp-2">
                        {p.description}
                      </p>
                    </div>
                    {href && (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${p.title}`}
                        className="shrink-0 rounded-lg border border-[var(--ei-border)] p-2 text-[var(--ei-cyan)] hover:border-[var(--ei-cyan)]"
                      >
                        <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 ei-panel rounded-2xl p-6 space-y-4">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-[#f8fafc]">
              <Award size={18} className="text-[var(--ei-cyan)]" />
              Certifications ({certificates.length})
            </h2>
            <div className="space-y-2.5 max-h-[420px] overflow-y-auto pr-1">
              {certificates.map((c, idx) => (
                <div
                  key={`${c.title}-${idx}`}
                  className="rounded-xl border border-[var(--ei-border)] bg-[#050811]/60 p-3"
                >
                  <p className="text-xs font-bold text-[#f8fafc]">{c.title}</p>
                  <p className="font-mono text-[11px] text-[var(--ei-cyan)]">
                    {c.issuer} &middot; {c.date}
                  </p>
                  {c.credentialId && (
                    <p className="font-mono text-[10px] text-[#94a3b8]">
                      ID: {c.credentialId}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div id="recruiter-contact" className="ei-panel rounded-2xl p-5 sm:p-8 space-y-5">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#F47736]">
              Get in Touch
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#F4F2EA]">
              Send a message
            </h2>
          </div>
          <ContactForm defaultCategory="Business Inquiry" />
        </div>
      </div>
    </div>
  );
}
