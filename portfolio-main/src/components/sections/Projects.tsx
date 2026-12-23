"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { ArrowUpRight, Github, Layers } from "lucide-react";
import { projects } from "~/data/projects";
import type { Project } from "~/types/data";
import { ProjectCaseStudyModal } from "~/components/ui/ProjectCaseStudyModal";
import { AnimatedCounter } from "~/components/ui/AnimatedCounter";

export function Projects() {
  const [activeIndex, setActiveIndex] = useState(0);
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

  const activeProject = projects[activeIndex] ?? projects[0];

  return (
    <section id="works" className="relative bg-[#0a0a0f] border-t border-[#f5f2ea]/10">
      {/* Split Curtain Header */}
      <div className="relative flex items-center justify-center py-20 md:py-28 px-6 overflow-hidden">
        <div
          className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-[#ff5500]/70"
          aria-hidden="true"
        />
        <div className="relative z-10 flex items-center gap-4 sm:gap-8 font-sans text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight uppercase">
          <span className="text-[#f5f2ea]">SELECTED</span>
          <span className="text-[#f5f2ea]/45">WORKS</span>
        </div>
      </div>

      {/* Main Split Showcase */}
      <div className="mx-auto max-w-7xl px-6 pb-24 md:px-12">
        <div className="grid gap-12 lg:grid-cols-12 items-start">
          {/* Left Sticky Preview Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <h2 className="font-sans text-3xl sm:text-4xl font-bold tracking-tight uppercase text-[#f5f2ea]">
              SELECTED WORKS
            </h2>

            <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-3xl border border-[#f5f2ea]/10 bg-[#0d111a] shadow-2xl">
              {activeProject?.image && (
                <Image
                  src={activeProject.image}
                  alt={activeProject.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-top transition-all duration-500"
                />
              )}
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-[#0a0a0f]/20 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-2">
                <div>
                  <p className="font-mono text-xs text-[#ff5500]">
                    Platform 0{activeIndex + 1} &middot; {activeProject?.title}
                  </p>
                  <p className="text-xs text-[#f5f2ea]/75 mt-0.5 line-clamp-1">
                    {activeProject?.subtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(activeProject)}
                  className="rounded-full border border-[#f5f2ea]/25 bg-[#0a0a0f]/80 px-3 py-1.5 font-mono text-[11px] text-[#f5f2ea] hover:border-[#ff5500] hover:text-[#ff5500] transition-colors cursor-pointer shrink-0"
                >
                  Case Study
                </button>
              </div>
            </div>
          </div>

          {/* Right Scrolling Project Cards */}
          <div className="lg:col-span-7 space-y-8">
            {projects.map((project, idx) => {
              const isActive = idx === activeIndex;
              const liveHref = project.liveUrl ?? project.websiteUrl;
              const displayHost = liveHref
                ? liveHref.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")
                : null;

              return (
                <article
                  key={project.id}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  className={`rounded-2xl border p-6 sm:p-8 transition-all duration-300 ${
                    isActive
                      ? "border-[#ff5500]/50 bg-[#0f0f16]"
                      : "border-[#f5f2ea]/10 bg-[#0d0d14] hover:border-[#f5f2ea]/25"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#f5f2ea]/[0.06] text-[#ff5500]">
                        <Layers size={14} />
                      </span>
                      <span className="font-mono text-2xl font-bold text-[#ff5500]">
                        0{idx + 1}
                      </span>
                    </div>
                    <span className="font-mono text-xs text-[#f5f2ea]/45">
                      {project.category ?? "Production"}
                    </span>
                  </div>

                  <h3 className="mt-5 font-sans text-2xl sm:text-3xl font-bold text-[#f5f2ea]">
                    {project.title}
                  </h3>

                  {project.id === "venueverse" && (
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        <AnimatedCounter target={200} suffix="+" /> Platform Users
                      </span>
                      <span className="rounded-full border border-[#ff5500]/40 bg-[#ff5500]/10 px-2.5 py-1 font-mono text-[10px] text-[#ff5500]">
                        Founder &amp; Lead Developer
                      </span>
                      <span className="rounded-full border border-[#f5f2ea]/15 px-2.5 py-1 font-mono text-[10px] text-[#f5f2ea]/75">
                        Built Beyond the Classroom
                      </span>
                    </div>
                  )}

                  <p className="mt-3 text-sm leading-relaxed text-[#f5f2ea]/70">
                    {project.description}
                  </p>

                  {/* Tech Pills separated by em-dash like reference */}
                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    {project.techStack.slice(0, 7).map((tech, tIdx) => (
                      <span key={tech} className="inline-flex items-center gap-2">
                        <span className="rounded-full border border-[#f5f2ea]/15 px-3 py-1 font-mono text-[11px] text-[#f5f2ea]/80">
                          {tech}
                        </span>
                        {tIdx < Math.min(project.techStack.length, 7) - 1 && (
                          <span className="text-[#f5f2ea]/20">&mdash;</span>
                        )}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#f5f2ea]/10 pt-4">
                    <div className="flex flex-wrap items-center gap-4">
                      {liveHref && displayHost && (
                        <a
                          href={liveHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-xs text-[#ff5500] hover:underline"
                        >
                          {displayHost}
                          <ArrowUpRight size={13} />
                        </a>
                      )}
                      {project.downloadUrl && (
                        <a
                          href={project.downloadUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-xs text-[#f5f2ea]/80 hover:text-[#ff5500]"
                        >
                          Download App
                          <ArrowUpRight size={13} />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-xs text-[#f5f2ea]/65 hover:text-[#f5f2ea]"
                        >
                          <Github size={13} />
                          Source
                        </a>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setActiveIndex(idx);
                        setSelectedProject(project);
                      }}
                      className="font-mono text-xs text-[#f5f2ea]/50 hover:text-[#ff5500] transition-colors cursor-pointer"
                    >
                      Tap to inspect
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      <ProjectCaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
