"use client";

import { useState, useEffect } from "react";
import { projects } from "~/data/projects";
import type { Project } from "~/types/data";
import { AnimatedSection } from "~/components/ui/AnimatedSection";
import { SectionHeading } from "~/components/ui/SectionHeading";
import { ProjectCard } from "~/components/ui/ProjectCard";
import { ProjectCaseStudyModal } from "~/components/ui/ProjectCaseStudyModal";

const FILTERS = [
  "All Projects",
  "Full Stack",
  "AI/ML",
  "Android",
  "Cybersecurity",
] as const;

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

  const filteredProjects =
    activeFilter === "All Projects"
      ? projects
      : projects.filter((p) => p.categories?.includes(activeFilter));

  return (
    <AnimatedSection id="projects">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Selected Engineering Work"
          title="Projects & Case Studies"
          subtitle="Production web platforms, native Android applications, and AI/ML security systems"
        />

        {/* Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by domain"
          className="mb-8 flex flex-wrap items-center justify-center gap-2"
        >
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter)}
                className={`rounded-xl px-4 py-2 font-mono text-xs font-medium transition-all cursor-pointer ${
                  isActive
                    ? "bg-[var(--ei-accent-primary)] text-[#070B14] shadow-[0_0_20px_rgba(0,217,255,0.25)]"
                    : "border border-[var(--ei-border)] bg-[var(--ei-bg-elevated)] text-[var(--ei-text-secondary)] hover:border-[var(--ei-border-hover)] hover:text-[var(--ei-text-primary)]"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid gap-6 grid-cols-1 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              featured={
                activeFilter === "All Projects" ? project.featured : false
              }
              onOpenCaseStudy={setSelectedProject}
              className="h-full"
            />
          ))}
        </div>
      </div>

      <ProjectCaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </AnimatedSection>
  );
}
