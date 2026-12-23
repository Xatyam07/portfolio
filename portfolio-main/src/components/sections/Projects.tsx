"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { ExternalLink, Github, Globe, Download, ArrowUpRight, Smartphone } from "lucide-react";
import { projects } from "~/data/projects";
import type { Project } from "~/types/data";
import { ProjectCaseStudyModal } from "~/components/ui/ProjectCaseStudyModal";
import { AnimatedCounter } from "~/components/ui/AnimatedCounter";

const FILTERS = ["All Projects", "Full Stack", "AI/ML", "Android", "Cybersecurity"] as const;

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<string>("All Projects");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    const handler = (e: Event) => {
      const custom = e as CustomEvent<{ id: string }>;
      const found = projects.find((p) => p.id === custom.detail?.id);
      if (found) setSelectedProject(found);
    };
    window.addEventListener("open-project-case-study", handler);
    return () => window.removeEventListener("open-project-case-study", handler);
  }, []);

  const filtered =
    activeFilter === "All Projects"
      ? projects
      : projects.filter((p) => p.categories?.includes(activeFilter));

  return (
    <section
      id="projects"
      className="py-20 md:py-28 px-4 md:px-6 border-t border-[var(--ei-border)]"
    >
      <div className="mx-auto max-w-7xl space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[var(--ei-cyan)]">
              Shipped Systems
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#f8fafc]">
              Production Projects &amp; Case Studies
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects"
            className="flex flex-wrap gap-2"
          >
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                role="tab"
                aria-selected={activeFilter === f}
                onClick={() => setActiveFilter(f)}
                className={`rounded-xl px-3.5 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
                  activeFilter === f
                    ? "bg-[var(--ei-cyan)] text-[#050811] font-semibold"
                    : "border border-[var(--ei-border)] bg-[#0b1220] text-[#94a3b8] hover:text-[#f8fafc]"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {filtered.map((project) => (
            <article
              key={project.id}
              className="ei-panel ei-panel-hover rounded-2xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="relative h-56 sm:h-64 w-full overflow-hidden border-b border-[var(--ei-border)] bg-[#050811]">
                  {project.deviceFrame ? (
                    <div className="flex h-full w-full items-center justify-center p-4 bg-gradient-to-br from-[#0b1220] to-[#050811]">
                      <div className="relative h-full w-full max-w-md overflow-hidden rounded-xl border-2 border-slate-700/80 shadow-xl">
                        <div className="flex items-center gap-1.5 border-b border-slate-800 bg-slate-900 px-3 py-1">
                          <Smartphone size={11} className="text-[var(--ei-cyan)]" />
                          <span className="font-mono text-[10px] text-slate-300">
                            GuardianX &middot; Android Parent &amp; Child Suite
                          </span>
                        </div>
                        <div className="relative h-[calc(100%-24px)] w-full">
                          <Image
                            src={project.image}
                            alt={`${project.title} preview`}
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover object-top"
                          />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <Image
                      src={project.image}
                      alt={`${project.title} screenshot`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover object-top"
                    />
                  )}
                  {project.category && (
                    <span className="absolute top-3 left-3 rounded-full border border-[var(--ei-cyan)]/40 bg-[#050811]/85 px-3 py-0.5 font-mono text-[10px] text-[var(--ei-cyan)] backdrop-blur-md">
                      {project.category}
                    </span>
                  )}
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-bold text-[#f8fafc]">
                      {project.title}
                    </h3>
                    {project.id === "venueverse" && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-400">
                        <AnimatedCounter target={200} suffix="+" /> Platform Users
                      </span>
                    )}
                  </div>

                  {project.subtitle && (
                    <p className="font-mono text-xs text-[var(--ei-cyan)]">
                      {project.subtitle}
                    </p>
                  )}

                  <p className="text-sm leading-relaxed text-[#94a3b8]">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-[var(--ei-border)] bg-[#050811]/70 px-2.5 py-1 font-mono text-[11px] text-[#94a3b8]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--ei-border)]">
                <div className="flex flex-wrap gap-2.5">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--ei-cyan)] px-3.5 py-2 text-xs font-semibold text-[#050811] hover:opacity-90"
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
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--ei-cyan)] px-3.5 py-2 text-xs font-semibold text-[#050811] hover:opacity-90"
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
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--ei-cyan)]/40 bg-[var(--ei-cyan)]/10 px-3.5 py-2 text-xs font-semibold text-[var(--ei-cyan)] hover:bg-[var(--ei-cyan)]/20"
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
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--ei-border)] bg-[#050811] px-3 py-2 text-xs font-medium text-[#94a3b8] hover:text-[#f8fafc]"
                    >
                      <Github size={13} />
                      GitHub
                    </a>
                  )}
                </div>

                {project.caseStudy && (
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1 font-mono text-xs text-[var(--ei-cyan)] hover:underline cursor-pointer"
                  >
                    Case Study
                    <ArrowUpRight size={13} />
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      <ProjectCaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
