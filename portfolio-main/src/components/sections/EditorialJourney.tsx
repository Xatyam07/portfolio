"use client";

import { ArrowUpRight } from "lucide-react";
import { skillCategories } from "~/data/skills";
import type { GitHubProfile, GitHubRepo } from "~/lib/github";

interface EditorialJourneyProps {
  githubProfile: GitHubProfile;
  githubRepos: GitHubRepo[];
}

const CAPABILITIES = [
  {
    index: "#01",
    title: "Full-Stack Web",
    detail: "Next.js, React, TypeScript, FastAPI, Node.js & PostgreSQL.",
  },
  {
    index: "#02",
    title: "Real-Time Systems",
    detail: "WebSockets, WebRTC signaling, live status & event synchronization.",
  },
  {
    index: "#03",
    title: "AI & Cybersecurity",
    detail: "NLP threat detection, multimodal inference & secure authentication.",
  },
  {
    index: "#04",
    title: "Android Engineering",
    detail: "Native Kotlin, Jetpack Compose, Material 3 & background services.",
  },
];

const EDUCATION = [
  {
    period: "Oct 2023 – Present (2027)",
    institution: "Pranveer Singh Institute of Technology, Kanpur",
    degree: "B.Tech in Computer Science Engineering",
    score: "GPA: 7.2",
  },
  {
    period: "2022",
    institution: "S.R. Education Centre, Kanpur",
    degree: "CISCE Intermediate (Class XII)",
    score: "66.7%",
  },
  {
    period: "2020",
    institution: "S.R. Education Centre, Kanpur",
    degree: "CISCE High School (Class X)",
    score: "81.5%",
  },
];

export function EditorialJourney({
  githubProfile,
  githubRepos,
}: EditorialJourneyProps) {
  return (
    <section
      id="journey"
      className="border-t border-[#f5f2ea]/10 bg-[#0a0a0f] py-24 md:py-32 px-5 md:px-10"
    >
      <div className="mx-auto max-w-7xl space-y-20">
        {/* Editorial Intro Statement */}
        <div className="grid gap-8 lg:grid-cols-12 items-end">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#f59e0b]">
              The Journey &middot; Kanpur &rarr; Production
            </p>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-[-0.03em] leading-[1.04] text-[#f5f2ea]">
              Shaping software{" "}
              <span className="text-[#f5f2ea]/45">that feels alive.</span>
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="text-sm sm:text-base leading-relaxed text-[#f5f2ea]/65">
              B.Tech Computer Science undergraduate at PSIT Kanpur and Lead
              Developer of VenueVerse (200+ registered users). Focused on
              shipping reliable, production-deployed software from database schema
              to final motion.
            </p>
          </div>
        </div>

        {/* 4-Column Capability Hairline Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {CAPABILITIES.map((cap) => (
            <div key={cap.index} className="border-t border-[#f5f2ea]/15 pt-4 space-y-2">
              <p className="font-mono text-xs text-[#f59e0b]">{cap.index}</p>
              <h3 className="font-display text-lg font-semibold text-[#f5f2ea]">
                {cap.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#f5f2ea]/60">
                {cap.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Education & Technical Stack Minimal Editorial Grid */}
        <div className="grid gap-10 lg:grid-cols-12 border-t border-[#f5f2ea]/10 pt-14">
          <div className="lg:col-span-5 space-y-6">
            <p className="font-mono text-xs tracking-[0.18em] uppercase text-[#f59e0b]">
              Education
            </p>
            <div className="space-y-6">
              {EDUCATION.map((edu, idx) => (
                <div
                  key={`${edu.institution}-${idx}`}
                  className="border-l border-[#f5f2ea]/15 pl-5 space-y-1"
                >
                  <p className="font-mono text-[11px] text-[#f5f2ea]/45">
                    {edu.period}
                  </p>
                  <h4 className="font-display text-base font-semibold text-[#f5f2ea]">
                    {edu.institution}
                  </h4>
                  <p className="text-sm text-[#f5f2ea]/70">
                    {edu.degree} &middot; {edu.score}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center justify-between gap-4">
              <p className="font-mono text-xs tracking-[0.18em] uppercase text-[#f59e0b]">
                Core Stack
              </p>
              <a
                href={githubProfile.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs text-[#f5f2ea]/60 hover:text-[#f59e0b] transition-colors"
              >
                github.com/{githubProfile.login} ({githubProfile.public_repos} repos)
                <ArrowUpRight size={13} />
              </a>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {skillCategories.slice(0, 6).map((group) => (
                <div
                  key={group.category}
                  className="rounded-xl border border-[#f5f2ea]/10 bg-[#111118]/70 p-4 space-y-2"
                >
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#f59e0b]">
                    {group.category}
                  </p>
                  <p className="text-xs leading-relaxed text-[#f5f2ea]/75">
                    {group.skills.map((s) => s.name).join(" · ")}
                  </p>
                </div>
              ))}
            </div>

            {githubRepos.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {githubRepos.slice(0, 4).map((repo) => (
                  <a
                    key={repo.name}
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#f5f2ea]/12 px-3.5 py-1.5 font-mono text-[11px] text-[#f5f2ea]/70 hover:border-[#f59e0b] hover:text-[#f5f2ea] transition-colors"
                  >
                    {repo.name}
                    <ArrowUpRight size={11} />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
