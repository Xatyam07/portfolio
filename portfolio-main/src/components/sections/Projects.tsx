"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { ExternalLink, Github, Globe, Download, ArrowUpRight } from "lucide-react";
import { projects } from "~/data/projects";
import type { Project } from "~/types/data";
import { ProjectCaseStudyModal } from "~/components/ui/ProjectCaseStudyModal";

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
      id="works"
      className="border-t border-[#f5f2ea]/10 bg-[#0a0a0f] py-24 md:py-32 px-5 md:px-10"
    >
      <div id="projects" className="mx-auto max-w-7xl space-y-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#f59e0b]">
              Shipped Platforms &middot; Production Works
            </p>
            <h2 className="mt-3 font-display text-4xl sm:text-6xl md:text-7xl font-bold uppercase tracking-[-0.04em] leading-[0.95] text-[#f5f2ea]">
              Selected Works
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
                className={`rounded-full px-4 py-1.5 font-mono text-[11px] tracking-wider uppercase transition-colors cursor-pointer ${
                  activeFilter === f
                    ? "bg-[#f5f2ea] text-[#0a0a0f] font-semibold"
                    : "border border-[#f5f2ea]/15 text-[#f5f2ea]/60 hover:border-[#f59e0b]/60 hover:text-[#f5f2ea]"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-14">
          {filtered.map((project, idx) => {
            const num = String(idx + 1).padStart(2, "0");
            const reversed = idx % 2 === 1;

            return (
              <article
                key={project.id}
                className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center border-t border-[#f5f2ea]/10 pt-12"
              >
                {/* Preview Column */}
                <div
                  className={`lg:col-span-6 ${
                    reversed ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#f5f2ea]/12 bg-[#111118]">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                </div>

                {/* Editorial Details Column */}
                <div
                  className={`lg:col-span-6 space-y-5 ${
                    reversed ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-2xl font-bold text-[#f59e0b]">
                      {num}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#f5f2ea]/45">
                      {project.category ?? "Software Engineering"}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#f5f2ea]">
                      {project.title}
                    </h3>
                    {project.subtitle && (
                      <p className="mt-1.5 font-mono text-xs text-[#f59e0b]">
                        {project.subtitle}
                      </p>
                    )}
                  </div>

                  <p className="text-sm sm:text-base leading-relaxed text-[#f5f2ea]/70">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.techStack.slice(0, 7).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[#f5f2ea]/12 px-3 py-1 font-mono text-[11px] text-[#f5f2ea]/70"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#f5f2ea] px-4 py-2 text-xs font-semibold text-[#0a0a0f] hover:bg-[#f59e0b] transition-colors"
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
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#f5f2ea] px-4 py-2 text-xs font-semibold text-[#0a0a0f] hover:bg-[#f59e0b] transition-colors"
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
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#f59e0b]/50 px-4 py-2 text-xs font-semibold text-[#f59e0b] hover:bg-[#f59e0b] hover:text-[#0a0a0f] transition-colors"
                      >
                        <Download size={13} />
                        Download App
                      </a>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#f5f2ea]/20 px-4 py-2 text-xs font-medium text-[#f5f2ea]/80 hover:border-[#f5f2ea] transition-colors"
                      >
                        <Github size={13} />
                        GitHub
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="ml-auto inline-flex items-center gap-1 font-mono text-xs text-[#f59e0b] hover:underline cursor-pointer"
                    >
                      Case Study
                      <ArrowUpRight size={13} />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <ProjectCaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
