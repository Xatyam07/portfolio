"use client";
/* eslint-disable @next/next/no-img-element */

import { useState, useMemo } from "react";
import { Github, Star, GitFork, ExternalLink, Search, Cpu } from "lucide-react";
import { projects } from "~/data/projects";
import { skillCategories } from "~/data/skills";
import type { GitHubProfile, GitHubRepo } from "~/lib/github";
import { ArchitectureDiagram } from "~/components/ui/ArchitectureDiagram";

interface EngineeringCommandCentreProps {
  githubProfile: GitHubProfile;
  githubRepos: GitHubRepo[];
}

export function EngineeringCommandCentre({
  githubProfile,
  githubRepos,
}: EngineeringCommandCentreProps) {
  const archProjects = projects.filter((p) => p.caseStudy?.architecture?.length);
  const [selectedProjId, setSelectedProjId] = useState(archProjects[0]?.id ?? "venueverse");
  const [skillQuery, setSkillQuery] = useState("");
  const [skillCat, setSkillCat] = useState("All");

  const activeProject =
    archProjects.find((p) => p.id === selectedProjId) ?? archProjects[0];

  const filteredSkills = useMemo(() => {
    const q = skillQuery.trim().toLowerCase();
    return skillCategories
      .filter((c) => skillCat === "All" || c.category === skillCat)
      .map((c) => ({
        ...c,
        skills: c.skills.filter(
          (s) =>
            !q ||
            s.name.toLowerCase().includes(q) ||
            s.usedIn?.some((p) => p.toLowerCase().includes(q))
        ),
      }))
      .filter((c) => c.skills.length > 0);
  }, [skillQuery, skillCat]);

  return (
    <section
      id="command-centre"
      className="py-20 md:py-28 px-4 md:px-6 border-t border-[var(--ei-border)]"
    >
      <div className="mx-auto max-w-7xl space-y-14">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--ei-cyan)]/30 bg-[var(--ei-cyan)]/10 px-3 py-1 font-mono text-[11px] text-[var(--ei-cyan)] uppercase tracking-wider">
            <Cpu size={13} />
            Engineering Command Centre
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#f8fafc]">
            Architecture, Repositories &amp; Technology Matrix
          </h2>
          <p className="mt-3 text-base text-[#94a3b8]">
            Inspect live system architectures across my shipped products, public
            GitHub repositories, and verified production stack.
          </p>
        </div>

        <div className="ei-panel rounded-2xl p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-xs text-[var(--ei-cyan)] uppercase tracking-wider">
                Interactive System Architecture
              </p>
              <p className="text-sm text-[#94a3b8] mt-0.5">
                Select a platform to inspect its frontend, API, real-time, database, and cloud layers
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {archProjects.slice(0, 4).map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedProjId(p.id)}
                  className={`rounded-xl px-3.5 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
                    p.id === selectedProjId
                      ? "bg-[var(--ei-cyan)] text-[#050811] font-semibold"
                      : "border border-[var(--ei-border)] bg-[#050811] text-[#94a3b8] hover:text-[#f8fafc]"
                  }`}
                >
                  {p.title}
                </button>
              ))}
            </div>
          </div>

          {activeProject?.caseStudy?.architecture && (
            <ArchitectureDiagram nodes={activeProject.caseStudy.architecture} />
          )}
        </div>

        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--ei-cyan)]/35 bg-[var(--ei-cyan)]/10 text-[var(--ei-cyan)]">
                <Github size={20} />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-[#f8fafc]">
                  GitHub Activity &mdash; @{githubProfile.login}
                </h3>
                <p className="font-mono text-xs text-[#94a3b8]">
                  {githubProfile.public_repos} Public Repositories &middot;{" "}
                  {githubProfile.followers} Followers
                </p>
              </div>
            </div>
            <a
              href={githubProfile.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--ei-border)] bg-[#0b1220] px-4 py-2 font-mono text-xs text-[#f8fafc] hover:border-[var(--ei-cyan)]/50"
            >
              github.com/{githubProfile.login}
              <ExternalLink size={13} />
            </a>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {githubRepos.map((repo) => (
              <a
                key={repo.name}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="ei-panel ei-panel-hover rounded-2xl p-4 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-sm font-bold text-[#f8fafc] group-hover:text-[var(--ei-cyan)] truncate">
                      {repo.name}
                    </span>
                    <ExternalLink size={13} className="text-[#94a3b8] shrink-0" />
                  </div>
                  <p className="mt-1.5 text-xs text-[#94a3b8] line-clamp-2">
                    {repo.description || "Public software engineering repository."}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-[var(--ei-border)] pt-2.5 font-mono text-[11px] text-[#94a3b8]">
                  <span className="text-[var(--ei-cyan)]">
                    {repo.language ?? "Repository"}
                  </span>
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-1">
                      <Star size={11} />
                      {repo.stargazers_count}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <GitFork size={11} />
                      {repo.forks_count}
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>

        <div className="space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <h3 className="font-display text-xl font-bold text-[#f8fafc]">
              Verified Technology Stack
            </h3>
            <div className="relative w-full md:w-80">
              <Search
                size={15}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#94a3b8]"
              />
              <input
                type="search"
                value={skillQuery}
                onChange={(e) => setSkillQuery(e.target.value)}
                placeholder="Filter tech or project (e.g. FastAPI)..."
                aria-label="Filter technologies"
                className="w-full rounded-xl border border-[var(--ei-border)] bg-[#0b1220] py-2 pl-9 pr-3 text-xs text-[#f8fafc] placeholder:text-[#94a3b8] focus:border-[var(--ei-cyan)] focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {["All", ...skillCategories.map((c) => c.category)].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSkillCat(cat)}
                className={`rounded-lg px-3 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                  skillCat === cat
                    ? "bg-[var(--ei-cyan)] text-[#050811] font-semibold"
                    : "border border-[var(--ei-border)] bg-[#0b1220] text-[#94a3b8] hover:text-[#f8fafc]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredSkills.map((category) => (
              <div key={category.category} className="ei-panel rounded-2xl p-4">
                <div className="mb-3 flex items-center justify-between border-b border-[var(--ei-border)] pb-2">
                  <span className="font-display text-xs font-semibold text-[#f8fafc]">
                    {category.category}
                  </span>
                  <span className="font-mono text-[11px] text-[var(--ei-cyan)]">
                    {category.skills.length}
                  </span>
                </div>
                <div className="space-y-2">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex items-center justify-between gap-2 rounded-lg border border-[var(--ei-border)] bg-[#050811]/60 px-2.5 py-1.5"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <img
                          src={skill.icon}
                          alt=""
                          width={16}
                          height={16}
                          loading="lazy"
                          className="shrink-0"
                        />
                        <span className="text-xs font-medium text-[#f8fafc] truncate">
                          {skill.name}
                        </span>
                      </div>
                      {skill.usedIn && (
                        <span className="font-mono text-[10px] text-[#94a3b8] truncate max-w-[120px]">
                          {skill.usedIn[0]}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

