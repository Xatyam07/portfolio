"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { projects } from "~/data/projects";
import { certificates } from "~/data/certificates";
import { experiences } from "~/data/experience";
import type { GitHubProfile } from "~/lib/github";
import { AnimatedCounter } from "~/components/ui/AnimatedCounter";

interface EngineeringDeskProps {
  githubProfile: GitHubProfile;
}

const SYSTEMS = [
  {
    id: "venueverse",
    label: "VenueVerse",
    badge: "production",
    url: "https://www.venueverse.sbs/",
    headline: "venueverse.sbs",
    sub: "Next.js · FastAPI · PostgreSQL · Firebase · Cloudinary",
    flow: ["Client UI", "REST API", "Firebase Auth", "PostgreSQL", "Cloudinary"],
    summary:
      "Owned the full SDLC end-to-end: architecture, development, testing, and deployment across Vercel & Render.",
  },
  {
    id: "guardianx",
    label: "GuardianX",
    badge: "android",
    url: "https://guardiany.vercel.app/",
    headline: "guardiany.vercel.app",
    sub: "Kotlin · Jetpack Compose · Material 3 · FastAPI · WebRTC · WebSockets",
    flow: ["Parent & Child Apps", "FastAPI Auth", "WebRTC / WS", "PostgreSQL"],
    summary:
      "Consent-based native Android safety suite with real-time GPS, digital wellbeing analytics, and integrated APK updates.",
  },
  {
    id: "cyberthreatai",
    label: "CyberThreatAI",
    badge: "ai / ml",
    url: "https://cyberthreatai.me/",
    headline: "cyberthreatai.me",
    sub: "Python · FastAPI · Transformers · Scikit-Learn · OpenCV",
    flow: ["URL / Media Input", "Preprocessing", "NLP & Vision", "Explainable AI"],
    summary:
      "Multimodal threat detection platform combining NLP models, heuristic rules, and live fact-checking APIs.",
  },
  {
    id: "homesphere-ai",
    label: "HomeSphere AI",
    badge: "web app",
    url: "https://homesphereai.vercel.app/",
    headline: "homesphereai.vercel.app",
    sub: "Next.js · React · TypeScript · Tailwind CSS · Vercel",
    flow: ["Service UI", "AI Assistant", "Discovery", "Booking Flow"],
    summary:
      "AI-powered home services platform simplifying discovery and booking of professional household services.",
  },
  {
    id: "github",
    label: "GitHub Xatyam07",
    badge: "open source",
    url: "https://github.com/Xatyam07",
    headline: "github.com/Xatyam07",
    sub: "Python · TypeScript · Java · Kotlin · JavaScript",
    flow: ["Feature Branch", "Typecheck & Lint", "CI Build", "Vercel Deploy"],
    summary:
      "Public repositories spanning full-stack web apps, multimodal AI pipelines, and cross-platform mobile builds.",
  },
];

export function EngineeringDesk({ githubProfile }: EngineeringDeskProps) {
  const [selectedId, setSelectedId] = useState(SYSTEMS[0].id);
  const current = SYSTEMS.find((s) => s.id === selectedId) ?? SYSTEMS[0];

  return (
    <section
      id="desk"
      className="relative overflow-hidden border-t border-[#f5f2ea]/10 bg-[#0a0a0f] py-24 md:py-32 px-6 md:px-16"
    >
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="grid gap-6 md:grid-cols-12 items-end">
          <div className="md:col-span-7">
            <p className="font-mono text-xs text-[#ff5500]">
              Engineering desk &middot; verified systems
            </p>
            <h2 className="mt-2 font-sans text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#f5f2ea]">
              Six systems. Shipped live.
            </h2>
          </div>
          <p className="md:col-span-5 text-sm leading-relaxed text-[#f5f2ea]/65">
            Every system below is built and verified from source to production.
            Select a platform to inspect its live architecture pipeline and
            deployment target.
          </p>
        </div>

        {/* 5 System Pills */}
        <div className="mt-10 flex flex-wrap gap-3">
          {SYSTEMS.map((sys) => {
            const active = sys.id === selectedId;
            return (
              <button
                key={sys.id}
                type="button"
                onClick={() => setSelectedId(sys.id)}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-all cursor-pointer ${
                  active
                    ? "border-[#ff5500]/60 bg-[#f5f2ea]/[0.06] text-[#f5f2ea]"
                    : "border-[#f5f2ea]/12 bg-transparent text-[#f5f2ea]/70 hover:border-[#f5f2ea]/30"
                }`}
              >
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span>{sys.label}</span>
                <span className="font-mono text-[10px] text-[#f5f2ea]/45">
                  {sys.badge}
                </span>
              </button>
            );
          })}
        </div>

        {/* 2-Column Desk Panel */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Left Panel: Architecture Pipeline */}
          <div className="lg:col-span-7 rounded-2xl border border-[#f5f2ea]/10 bg-[#0d0d14] p-6 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#f5f2ea]/50">
                <span>
                  {current.label} &middot; {current.badge}
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#ff5500]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#ff5500]" />
                  Live Verified
                </span>
              </div>

              <div className="mt-4 flex flex-wrap items-baseline justify-between gap-3">
                <p className="font-sans text-2xl sm:text-3xl font-bold text-emerald-400">
                  {current.headline}
                </p>
                <a
                  href={current.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs text-[#f5f2ea]/75 hover:text-[#ff5500]"
                >
                  Open Live
                  <ArrowUpRight size={13} />
                </a>
              </div>

              <p className="mt-2 font-mono text-xs text-[#f5f2ea]/55">
                {current.sub}
              </p>

              {/* Pipeline Visualization */}
              <div className="mt-8 flex flex-wrap items-center gap-2">
                {current.flow.map((node, i) => (
                  <div key={node} className="flex items-center gap-2">
                    <span className="rounded-lg border border-[#f5f2ea]/15 bg-[#0a0a0f] px-3 py-2 font-mono text-xs text-[#f5f2ea]">
                      {node}
                    </span>
                    {i < current.flow.length - 1 && (
                      <span className="font-mono text-xs text-[#ff5500]">
                        &rarr;
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-8 border-t border-[#f5f2ea]/10 pt-4 font-mono text-[11px] leading-relaxed text-[#f5f2ea]/55">
              {current.summary}
            </p>
          </div>

          {/* Right Panel: 2x2 Verified Stats */}
          <div className="lg:col-span-5 rounded-2xl border border-[#f5f2ea]/10 bg-[#0d0d14] overflow-hidden flex flex-col justify-between">
            <div className="grid grid-cols-2">
              <div className="border-b border-r border-[#f5f2ea]/10 p-5">
                <p className="font-sans text-2xl sm:text-3xl font-bold text-[#ff5500]">
                  <AnimatedCounter target={200} suffix="+" />
                </p>
                <p className="mt-1.5 text-xs text-[#f5f2ea]/55">
                  VenueVerse registered users (owners &amp; customers, free)
                </p>
              </div>
              <div className="border-b border-[#f5f2ea]/10 p-5">
                <p className="font-sans text-2xl sm:text-3xl font-bold text-[#f5f2ea]">
                  <AnimatedCounter target={300} suffix="+" />
                </p>
                <p className="mt-1.5 text-xs text-[#f5f2ea]/55">
                  DSA problems solved across LeetCode &amp; GFG
                </p>
              </div>
              <div className="border-b border-r border-[#f5f2ea]/10 p-5">
                <p className="font-sans text-2xl sm:text-3xl font-bold text-[#f5f2ea]">
                  {projects.length} / {certificates.length}
                </p>
                <p className="mt-1.5 text-xs text-[#f5f2ea]/55">
                  Shipped platforms &amp; verified certifications
                </p>
              </div>
              <div className="border-b border-[#f5f2ea]/10 p-5">
                <p className="font-sans text-2xl sm:text-3xl font-bold text-[#f5f2ea]">
                  {experiences.length} / {githubProfile.public_repos}
                </p>
                <p className="mt-1.5 text-xs text-[#f5f2ea]/55">
                  Engineering roles &amp; public GitHub repos
                </p>
              </div>
            </div>

            <div className="p-5">
              <p className="text-sm font-bold text-[#f5f2ea]">
                Full-stack ownership, end to end.
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#f5f2ea]/60">
                Architecture, REST APIs, database modeling, native Android
                integration, and production deployment across Vercel and Render.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
