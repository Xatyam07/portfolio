"use client";

import { useEffect } from "react";
import Image from "next/image";
import { X, ExternalLink, Github, Globe, Download, CheckCircle2, Server, AlertTriangle } from "lucide-react";
import type { Project } from "~/types/data";
import { ArchitectureDiagram } from "~/components/ui/ArchitectureDiagram";

interface ProjectCaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectCaseStudyModal({
  project,
  onClose,
}: ProjectCaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const cs = project.caseStudy;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} Engineering Case Study`}
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[var(--ei-border)] bg-[#0B1120] text-slate-100 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 px-5 py-4 sm:px-6">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#00D9FF]">
              Engineering Case Study &middot; {project.category ?? "Software"}
            </span>
            <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-white">
              {project.title}
            </h3>
            {project.subtitle && (
              <p className="text-xs sm:text-sm text-slate-400">
                {project.subtitle}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="rounded-lg p-2 text-slate-400 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
          {/* Screenshot */}
          {project.image && (
            <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-slate-800 bg-[#070B14]">
              <Image
                src={project.image}
                alt={`${project.title} screenshot`}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-cover object-top"
              />
            </div>
          )}

          {/* Problem & Solution */}
          {cs && (
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-4">
                <p className="font-mono text-xs uppercase tracking-wider text-[#8B5CF6]">
                  Problem Statement
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {cs.problem}
                </p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-4">
                <p className="font-mono text-xs uppercase tracking-wider text-[#10B981]">
                  Proposed Solution
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {cs.solution}
                </p>
              </div>
            </div>
          )}

          {/* Interactive System Architecture */}
          {cs?.architecture && cs.architecture.length > 0 && (
            <ArchitectureDiagram nodes={cs.architecture} />
          )}

          {/* Key Features & Challenges */}
          {cs && (
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
                <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#00D9FF]">
                  <CheckCircle2 size={14} />
                  Key Engineering Features
                </p>
                <ul className="mt-3 space-y-2 text-xs sm:text-sm text-slate-300">
                  {cs.features.map((f) => (
                    <li key={f} className="flex gap-2">
                      <span className="text-[#00D9FF]">•</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
                <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-amber-400">
                  <AlertTriangle size={14} />
                  Engineering Challenges
                </p>
                <ul className="mt-3 space-y-2 text-xs sm:text-sm text-slate-300">
                  {cs.challenges.map((c) => (
                    <li key={c} className="flex gap-2">
                      <span className="text-amber-400">•</span>
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Deployment Infrastructure & Outcomes */}
          {cs && (
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
                <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-300">
                  <Server size={14} className="text-[#8B5CF6]" />
                  Deployment Infrastructure
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {cs.infrastructure.map((inf) => (
                    <span
                      key={inf}
                      className="rounded-lg border border-slate-700 bg-slate-800/70 px-2.5 py-1 font-mono text-xs text-slate-200"
                    >
                      {inf}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
                <p className="font-mono text-xs uppercase tracking-wider text-[#10B981]">
                  Project Outcomes
                </p>
                <ul className="mt-2.5 space-y-1.5 text-xs sm:text-sm text-slate-300">
                  {cs.outcomes.map((o) => (
                    <li key={o} className="flex gap-2">
                      <span className="text-[#10B981]">✓</span>
                      <span>{o}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Tech Stack */}
          <div>
            <p className="mb-2 font-mono text-xs uppercase tracking-wider text-slate-400">
              Technology Stack
            </p>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-slate-700 bg-slate-800/60 px-3 py-1 font-mono text-xs text-slate-200"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 bg-[#070B14] px-5 py-3.5 sm:px-6">
          <div className="flex flex-wrap gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#00D9FF] px-4 py-2 text-xs font-semibold text-[#070B14] hover:opacity-90"
              >
                <ExternalLink size={14} />
                Live Demo
              </a>
            )}
            {project.websiteUrl && (
              <a
                href={project.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#00D9FF] px-4 py-2 text-xs font-semibold text-[#070B14] hover:opacity-90"
              >
                <Globe size={14} />
                Visit Website
              </a>
            )}
            {project.downloadUrl && (
              <a
                href={project.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#00D9FF]/40 bg-[#00D9FF]/10 px-4 py-2 text-xs font-semibold text-[#00D9FF] hover:bg-[#00D9FF]/20"
              >
                <Download size={14} />
                {project.downloadLabel ?? "Download App"}
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800/70 px-4 py-2 text-xs font-medium text-slate-200 hover:border-slate-500"
              >
                <Github size={14} />
                GitHub
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="text-xs font-mono text-slate-400 hover:text-white cursor-pointer"
          >
            Press Esc to close
          </button>
        </div>
      </div>
    </div>
  );
}
