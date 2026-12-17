"use client";

import Image from "next/image";
import {
  ExternalLink,
  Github,
  Sparkles,
  ShieldCheck,
  Zap,
  Users,
  Brain,
  Globe,
  Lock,
  Heart,
  MapPin,
  Building,
  Mic,
  Activity,
  BarChart,
  Download,
  Smartphone,
  ArrowUpRight,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Project } from "~/types/data";
import { cn } from "~/lib/cn";

const highlightIcons: Record<string, LucideIcon> = {
  Sparkles,
  ShieldCheck,
  Zap,
  Users,
  Brain,
  Globe,
  Lock,
  Heart,
  MapPin,
  Building,
  Mic,
  Activity,
  BarChart,
  Smartphone,
};

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
  onOpenCaseStudy?: (project: Project) => void;
  className?: string;
}

export function ProjectCard({
  project,
  featured = false,
  onOpenCaseStudy,
  className,
}: ProjectCardProps) {
  return (
    <article
      className={cn(
        "group ei-card ei-card-hover flex flex-col overflow-hidden rounded-2xl",
        featured && "md:col-span-2",
        className
      )}
    >
      {/* Visual Preview */}
      {project.image && (
        <div
          className={cn(
            "relative w-full overflow-hidden border-b border-[var(--ei-border)] bg-[#070B14]",
            featured ? "h-60 sm:h-72" : "h-52"
          )}
        >
          {project.deviceFrame ? (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0B1120] via-[#070B14] to-[#111827] p-4">
              <div className="relative h-full w-full max-w-xl overflow-hidden rounded-xl border-2 border-slate-700/80 shadow-[0_0_40px_rgba(0,217,255,0.14)]">
                <div className="flex items-center gap-1.5 border-b border-slate-800 bg-slate-900/90 px-3 py-1.5">
                  <Smartphone size={12} className="text-[#00D9FF]" />
                  <span className="font-mono text-[10px] text-slate-300">
                    GuardianX · Android Parent &amp; Child Suite
                  </span>
                </div>
                <div className="relative h-[calc(100%-26px)] w-full">
                  <Image
                    src={project.image}
                    alt={`${project.title} application preview`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              </div>
            </div>
          ) : (
            <Image
              src={project.image}
              alt={`${project.title} screenshot`}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
            />
          )}

          {project.category && (
            <span className="absolute top-3 left-3 rounded-full border border-[var(--ei-accent-primary)]/40 bg-[#070B14]/85 px-3 py-1 font-mono text-[11px] font-medium text-[#00D9FF] backdrop-blur-md">
              {project.category}
            </span>
          )}
        </div>
      )}

      {/* Body */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--ei-accent-primary)]/30 bg-[var(--ei-accent-primary)]/10 font-mono text-xs font-bold text-[var(--ei-accent-primary)]">
                {project.title.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-[var(--ei-text-primary)] group-hover:text-[var(--ei-accent-primary)] transition-colors">
                  {project.title}
                </h3>
                {project.subtitle && (
                  <p className="text-xs text-[var(--ei-text-secondary)]">
                    {project.subtitle}
                  </p>
                )}
              </div>
            </div>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-[var(--ei-text-secondary)]">
            {project.description}
          </p>

          {/* Key Engineering Features */}
          {project.highlights && project.highlights.length > 0 && (
            <div
              className={cn(
                "mt-4 grid gap-2.5",
                featured ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1"
              )}
            >
              {project.highlights.map((highlight) => {
                const Icon = highlightIcons[highlight.icon];
                return (
                  <div
                    key={highlight.label}
                    className="flex items-start gap-2.5 rounded-xl border border-[var(--ei-border)] bg-[var(--ei-bg-primary)]/50 p-3"
                  >
                    {Icon && (
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--ei-accent-primary)]/10">
                        <Icon size={14} className="text-[var(--ei-accent-primary)]" />
                      </div>
                    )}
                    <div>
                      <p className="text-xs font-semibold text-[var(--ei-text-primary)]">
                        {highlight.label}
                      </p>
                      <p className="mt-0.5 text-[11px] leading-relaxed text-[var(--ei-text-secondary)]">
                        {highlight.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Tech Stack */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-[var(--ei-border)] bg-[var(--ei-bg-primary)]/60 px-2.5 py-1 font-mono text-[11px] text-[var(--ei-text-secondary)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--ei-border)] pt-4">
          <div className="flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--ei-accent-primary)] px-3.5 py-2 text-xs font-semibold text-[#070B14] transition-opacity hover:opacity-90"
              >
                <ExternalLink size={13} />
                Live Demo
              </a>
            )}

            {project.websiteUrl && (
              <a
                href={project.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--ei-accent-primary)] px-3.5 py-2 text-xs font-semibold text-[#070B14] transition-opacity hover:opacity-90"
              >
                <Globe size={13} />
                Visit Website
              </a>
            )}

            {project.downloadUrl && (
              <a
                href={project.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--ei-accent-primary)]/40 bg-[var(--ei-accent-primary)]/10 px-3.5 py-2 text-xs font-semibold text-[var(--ei-accent-primary)] transition-colors hover:bg-[var(--ei-accent-primary)]/20"
              >
                <Download size={13} />
                {project.downloadLabel ?? "Download App"}
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--ei-border)] bg-[var(--ei-bg-primary)]/60 px-3 py-2 text-xs font-medium text-[var(--ei-text-secondary)] hover:border-[var(--ei-border-hover)] hover:text-[var(--ei-text-primary)] transition-colors"
              >
                <Github size={13} />
                GitHub
              </a>
            )}
          </div>

          {project.caseStudy && onOpenCaseStudy && (
            <button
              type="button"
              onClick={() => onOpenCaseStudy(project)}
              className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[var(--ei-accent-secondary)] hover:text-[var(--ei-accent-primary)] transition-colors cursor-pointer"
            >
              View Case Study
              <ArrowUpRight size={14} />
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
