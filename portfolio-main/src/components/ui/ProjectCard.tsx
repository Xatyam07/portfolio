"use client";

import Image from "next/image";
import {
  ExternalLink,
  Package,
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
  className?: string;
}

export function ProjectCard({
  project,
  featured = false,
  className,
}: ProjectCardProps) {
  const isDisabled = project.disabled;

  return (
    <div
      className={cn(
        "group overflow-hidden rounded-xl glass transition-all duration-300",
        isDisabled
          ? "opacity-40 cursor-not-allowed"
          : "glass-hover hover:-translate-y-2 hover:shadow-[0_0_40px_rgba(239,68,68,0.15)]",
        featured && "md:col-span-2",
        className
      )}
    >
      {project.image && (
        <div className="relative h-56 w-full overflow-hidden">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      )}

      <div className="p-6">
        <div className="mb-4">
          <div className="flex flex-wrap items-center gap-3">
            <h3
              className={cn(
                "text-xl font-semibold transition-colors",
                isDisabled
                  ? "text-[#555]"
                  : "text-[#fafafa] group-hover:text-red-400"
              )}
            >
              {project.title}
            </h3>

            {project.subtitle && (
              <span className="text-xs font-medium text-red-400/90">
                {project.subtitle}
              </span>
            )}

            {isDisabled && (
              <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-wider text-[#555]">
                Soon
              </span>
            )}
          </div>

          <p
            className={cn(
              "mt-2 text-sm leading-relaxed",
              isDisabled ? "text-[#444]" : "text-[#a1a1aa]"
            )}
          >
            {project.description}
          </p>
        </div>

        {featured &&
          project.highlights &&
          project.highlights.length > 0 && (
            <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {project.highlights.map((highlight) => {
                const Icon = highlightIcons[highlight.icon];

                return (
                  <div
                    key={highlight.label}
                    className="flex items-start gap-3 rounded-lg border border-white/[0.06] bg-white/[0.03] p-3"
                  >
                    {Icon && (
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-red-500/10">
                        <Icon size={16} className="text-red-400" />
                      </div>
                    )}

                    <div>
                      <p className="text-sm font-medium text-[#fafafa]">
                        {highlight.label}
                      </p>

                      <p className="mt-0.5 text-xs leading-relaxed text-[#a1a1aa]">
                        {highlight.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

        <div className="mb-4 flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className={cn(
                "rounded-full border px-3 py-1 text-xs font-mono",
                isDisabled
                  ? "border-white/5 bg-white/[0.02] text-[#444]"
                  : "border-white/10 bg-white/5 text-[#a1a1aa]"
              )}
            >
              {tech}
            </span>
          ))}
        </div>

        {!isDisabled && (
          <div className="flex flex-wrap gap-4">
            {project.npmUrl && (
              <a
                href={project.npmUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-sm text-[#a1a1aa] hover:text-red-400 transition-colors"
              >
                <Package size={16} />
                npm
              </a>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-sm text-[#a1a1aa] hover:text-red-400 transition-colors"
              >
                <ExternalLink size={16} />
                Live Demo
              </a>
            )}

            {project.websiteUrl && (
              <a
                href={project.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-sm text-[#a1a1aa] hover:text-red-400 transition-colors"
              >
                <Globe size={16} />
                Visit Website
              </a>
            )}

            {project.downloadUrl && (
              <a
                href={project.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-sm text-[#a1a1aa] hover:text-red-400 transition-colors"
              >
                <Download size={16} />
                {project.downloadLabel ?? "Download App"}
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

