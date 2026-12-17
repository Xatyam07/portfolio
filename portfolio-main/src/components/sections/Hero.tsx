"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Download, Github, Linkedin, Terminal, CheckCircle2 } from "lucide-react";
import { personalInfo } from "~/data/personal";

const ROLES = [
  "Full Stack Developer",
  "Backend Engineer",
  "Android Developer",
  "AI/ML Developer",
];

const EDITOR_TABS = [
  {
    id: "config",
    filename: "engineer.config.ts",
    lang: "typescript",
    lines: [
      { text: 'export const engineer = {', color: "text-cyan-300" },
      { text: '  name: "Satyam Mishra",', color: "text-slate-200" },
      { text: '  role: "Full Stack & AI Engineer",', color: "text-slate-200" },
      { text: '  location: "Kanpur, India",', color: "text-slate-200" },
      { text: '  coreStack: [', color: "text-violet-300" },
      { text: '    "Next.js", "React", "TypeScript",', color: "text-emerald-300" },
      { text: '    "Python", "FastAPI", "PostgreSQL",', color: "text-emerald-300" },
      { text: '    "Kotlin", "Jetpack Compose", "WebRTC"', color: "text-emerald-300" },
      { text: '  ],', color: "text-violet-300" },
      { text: '  dsaSolved: "300+ (LeetCode & GFG)",', color: "text-amber-300" },
      { text: '  openToOpportunities: true,', color: "text-emerald-400" },
      { text: '};', color: "text-cyan-300" },
    ],
  },
  {
    id: "arch",
    filename: "architecture.json",
    lang: "json",
    lines: [
      { text: '{', color: "text-cyan-300" },
      { text: '  "productionSystems": {', color: "text-violet-300" },
      { text: '    "VenueVerse": "Next.js + FastAPI + PostgreSQL",', color: "text-slate-200" },
      { text: '    "CyberThreatAI": "Python + NLP + OpenCV + FastAPI",', color: "text-slate-200" },
      { text: '    "GuardianX": "Kotlin + Compose + WebRTC + FastAPI",', color: "text-slate-200" },
      { text: '    "HomeSphereAI": "Next.js + React + AI Assistant"', color: "text-slate-200" },
      { text: '  },', color: "text-violet-300" },
      { text: '  "deployment": ["Vercel", "Render", "Docker", "AWS"],', color: "text-emerald-300" },
      { text: '  "security": ["VAPT", "OWASP Top 10", "JWT"]', color: "text-amber-300" },
      { text: '}', color: "text-cyan-300" },
    ],
  },
  {
    id: "cli",
    filename: "stack.sh",
    lang: "bash",
    lines: [
      { text: "#!/usr/bin/env bash", color: "text-slate-400" },
      { text: "$ satyam --status", color: "text-cyan-300" },
      { text: "-> B.Tech CSE @ PSIT Kanpur (2023-2027)", color: "text-emerald-300" },
      { text: "-> Full Stack Developer @ VenueVerse", color: "text-slate-200" },
      { text: "-> Wipro TalentNext Java Full Stack Certified", color: "text-slate-200" },
      { text: "$ satyam --verify-builds", color: "text-cyan-300" },
      { text: "[OK] venueverse.sbs       200 OK", color: "text-emerald-400" },
      { text: "[OK] cyberthreatai.me     200 OK", color: "text-emerald-400" },
      { text: "[OK] guardiany.vercel.app 200 OK", color: "text-emerald-400" },
      { text: "[OK] homesphereai         200 OK", color: "text-emerald-400" },
    ],
  },
];

interface HeroProps {
  profileImage?: string;
}

export function Hero({ profileImage = "/profile/image2.jpeg" }: HeroProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [activeTab, setActiveTab] = useState(0);
  const [visibleLines, setVisibleLines] = useState(12);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 2600);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const total = EDITOR_TABS[activeTab].lines.length;
    if (visibleLines >= total) return;
    const interval = setInterval(() => {
      setVisibleLines((prev) => {
        if (prev >= total) {
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 55);
    return () => clearInterval(interval);
  }, [activeTab, visibleLines]);

  const githubUrl =
    personalInfo.socials.find((s) => s.platform === "GitHub")?.url ??
    "https://github.com/Xatyam07";
  const linkedinUrl =
    personalInfo.socials.find((s) => s.platform === "LinkedIn")?.url ??
    "https://www.linkedin.com/in/satyam-mishra-786by4/";

  const currentTab = EDITOR_TABS[activeTab];

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex items-center pt-28 pb-16 px-4 md:px-6 overflow-hidden"
    >
      {/* Abstract animated technical network SVG backdrop */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
        aria-hidden="true"
        viewBox="0 0 1200 700"
        fill="none"
      >
        <defs>
          <linearGradient id="net-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00D9FF" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        <path
          d="M80 140 L340 220 L620 110 L920 240 L1120 120"
          stroke="url(#net-grad)"
          strokeWidth="1"
          strokeDasharray="6 6"
        />
        <path
          d="M120 520 L420 410 L760 540 L1080 390"
          stroke="url(#net-grad)"
          strokeWidth="1"
          strokeDasharray="6 6"
        />
        <path
          d="M340 220 L420 410 M620 110 L760 540 M920 240 L1080 390"
          stroke="url(#net-grad)"
          strokeWidth="0.75"
          strokeOpacity="0.5"
        />
        {[
          [340, 220],
          [620, 110],
          [920, 240],
          [420, 410],
          [760, 540],
          [1080, 390],
        ].map(([cx, cy], i) => (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r="4"
            fill="#00D9FF"
            fillOpacity="0.65"
          />
        ))}
      </svg>

      {/* Ambient radial glow */}
      <div
        className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-[#00D9FF]/10 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-[#8B5CF6]/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl w-full grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
        {/* Left Column */}
        <div className="lg:col-span-7 min-w-0 space-y-6">
          {/* Availability + Profile frame */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="relative h-14 w-14 overflow-hidden rounded-2xl border border-[var(--ei-accent-primary)]/40 bg-[var(--ei-bg-secondary)] shadow-[0_0_24px_rgba(0,217,255,0.18)]">
              <Image
                src={profileImage}
                alt="Satyam Mishra"
                fill
                sizes="56px"
                priority
                className="object-cover"
              />
            </div>

            <div className="inline-flex max-w-full min-w-0 items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-[11px] sm:text-xs font-mono text-emerald-400">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span className="leading-snug">
                Open to Software Engineering &amp; Full Stack Roles
              </span>
            </div>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--ei-accent-primary)]">
              Satyam Mishra
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[var(--ei-text-primary)] leading-[1.1]">
              I engineer{" "}
              <span className="bg-gradient-to-r from-[#00D9FF] via-[#38BDF8] to-[#8B5CF6] bg-clip-text text-transparent">
                digital solutions.
              </span>
            </h1>
          </div>

          {/* Animated Role Indicator */}
          <div className="flex items-center gap-3 h-9">
            <span className="font-mono text-xs text-[var(--ei-text-secondary)]">
              role://
            </span>
            <AnimatePresence mode="wait">
              <motion.span
                key={ROLES[roleIndex]}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--ei-accent-secondary)]/35 bg-[var(--ei-accent-secondary)]/12 px-3 py-1 font-mono text-sm font-medium text-[#A78BFA]"
              >
                <CheckCircle2 size={14} className="text-[var(--ei-accent-primary)]" />
                {ROLES[roleIndex]}
              </motion.span>
            </AnimatePresence>
          </div>

          <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-[var(--ei-text-secondary)]">
            Computer Science undergraduate building scalable full-stack
            applications, intelligent AI-powered platforms, and real-time
            Android solutions using modern software engineering and cloud
            technologies.
          </p>

          {/* Primary Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--ei-accent-primary)] px-5 py-3 text-sm font-semibold text-[#070B14] shadow-[0_0_24px_rgba(0,217,255,0.28)] transition-all hover:opacity-90"
            >
              Explore My Work
              <ArrowRight size={16} />
            </a>

            <a
              href={personalInfo.resumeUrl}
              download="Satyam_Mishra_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--ei-border)] bg-[var(--ei-bg-elevated)] px-5 py-3 text-sm font-medium text-[var(--ei-text-primary)] transition-colors hover:border-[var(--ei-border-hover)]"
            >
              <Download size={16} className="text-[var(--ei-accent-primary)]" />
              Download Resume
            </a>

            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--ei-border)] bg-[var(--ei-bg-elevated)] px-4 py-3 text-sm font-medium text-[var(--ei-text-secondary)] transition-colors hover:border-[var(--ei-border-hover)] hover:text-[var(--ei-text-primary)]"
            >
              <Github size={16} />
              GitHub
            </a>

            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--ei-border)] bg-[var(--ei-bg-elevated)] px-4 py-3 text-sm font-medium text-[var(--ei-text-secondary)] transition-colors hover:border-[var(--ei-border-hover)] hover:text-[var(--ei-text-primary)]"
            >
              <Linkedin size={16} />
              LinkedIn
            </a>
          </div>
        </div>

        {/* Right Column: Interactive Code Editor */}
        <div className="lg:col-span-5 min-w-0">
          <div className="ei-card ei-gradient-border rounded-2xl overflow-hidden shadow-2xl">
            {/* Window Header & Tabs */}
            <div className="flex items-center justify-between border-b border-[var(--ei-border)] bg-[#0B1120] px-4 py-2.5">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <div className="flex items-center gap-1 overflow-x-auto">
                {EDITOR_TABS.map((tab, idx) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(idx);
                      setVisibleLines(1);
                    }}
                    className={`rounded-lg px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer whitespace-nowrap ${
                      activeTab === idx
                        ? "bg-[var(--ei-accent-primary)]/15 text-[var(--ei-accent-primary)] border border-[var(--ei-accent-primary)]/30"
                        : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    {tab.filename}
                  </button>
                ))}
              </div>
            </div>

            {/* Code Content */}
            <div className="bg-[#080D1A] p-4 sm:p-5 font-mono text-xs sm:text-[13px] leading-6 min-h-[290px] overflow-x-auto">
              {currentTab.lines.slice(0, visibleLines).map((line, i) => (
                <div key={i} className="flex gap-4">
                  <span className="w-5 shrink-0 select-none text-right text-slate-600">
                    {i + 1}
                  </span>
                  <span className={`${line.color} whitespace-pre`}>
                    {line.text}
                  </span>
                </div>
              ))}
              <div className="mt-2 flex items-center gap-2 text-[11px] text-slate-500">
                <Terminal size={12} className="text-[var(--ei-accent-primary)]" />
                <span>
                  {currentTab.lang} &middot; UTF-8 &middot; Press Ctrl+K for command palette
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
