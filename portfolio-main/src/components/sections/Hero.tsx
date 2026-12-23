"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, Download, Github, Linkedin, Briefcase, Users } from "lucide-react";
import { personalInfo } from "~/data/personal";
import { TopologyCanvas } from "~/components/effects/TopologyCanvas";
import { usePortfolioMode } from "~/components/providers/ModeProvider";
import { AnimatedCounter } from "~/components/ui/AnimatedCounter";

export function Hero() {
  const { setMode } = usePortfolioMode();
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const githubUrl =
    personalInfo.socials.find((s) => s.platform === "GitHub")?.url ??
    "https://github.com/Xatyam07";
  const linkedinUrl =
    personalInfo.socials.find((s) => s.platform === "LinkedIn")?.url ??
    "https://www.linkedin.com/in/satyam-mishra-786by4/";

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-24 pb-16 px-4 md:px-6 overflow-hidden bg-ei-grid"
    >
      <TopologyCanvas />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-[#00e5ff]/10 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/5 h-96 w-96 rounded-full bg-[#f59e0b]/10 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl w-full grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
        <div className="lg:col-span-7 min-w-0 space-y-6">
          <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-[var(--ei-cyan)]/35 bg-[#0b1220]/90 px-3.5 py-1.5 font-mono text-[11px] text-[var(--ei-cyan)]">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--ei-emerald)]" />
            <span className="truncate sm:whitespace-normal">
              SATYAM MISHRA &mdash; ENGINEERING INTELLIGENCE
            </span>
          </div>

          <div>
            <p className="font-mono text-xs sm:text-sm text-[#94a3b8]">
              Software Engineer | Full Stack Developer | AI &amp; Cybersecurity
            </p>
            <h1 className="mt-3 font-display text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-bold tracking-tight text-[#f8fafc] leading-[1.06]">
              Engineered for the{" "}
              <span className="bg-gradient-to-r from-[#00e5ff] via-[#38bdf8] to-[#818cf8] bg-clip-text text-transparent">
                real world.
              </span>
            </h1>
          </div>

          <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-[#94a3b8]">
            Building intelligent applications, secure systems and
            production-deployed software used by real people.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#venueverse"
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--ei-cyan)] px-5 py-3 text-sm font-semibold text-[#050811] shadow-[0_0_28px_rgba(0,229,255,0.25)] transition-opacity hover:opacity-90"
            >
              Explore Systems
              <ArrowRight size={16} />
            </a>

            <button
              type="button"
              onClick={() => setMode("recruiter")}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--ei-border)] bg-[#0b1220] px-5 py-3 text-sm font-medium text-[#f8fafc] hover:border-[var(--ei-cyan)]/50 transition-colors cursor-pointer"
            >
              <Briefcase size={16} className="text-[var(--ei-cyan)]" />
              Recruiter Mode
            </button>

            <a
              href={personalInfo.resumeUrl}
              download="Satyam_Mishra_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--ei-border)] bg-[#0b1220] px-4 py-3 text-sm font-medium text-[#f8fafc] hover:border-[var(--ei-cyan)]/50 transition-colors"
            >
              <Download size={16} className="text-[var(--ei-cyan)]" />
              Resume
            </a>

            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--ei-border)] bg-[#0b1220] px-3.5 py-3 text-sm text-[#94a3b8] hover:text-[#f8fafc] hover:border-[var(--ei-cyan)]/40 transition-colors"
            >
              <Github size={16} />
            </a>

            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--ei-border)] bg-[#0b1220] px-3.5 py-3 text-sm text-[#94a3b8] hover:text-[#f8fafc] hover:border-[var(--ei-cyan)]/40 transition-colors"
            >
              <Linkedin size={16} />
            </a>
          </div>

          <div className="grid grid-cols-3 gap-3 pt-4 max-w-xl">
            <div className="ei-panel rounded-xl p-3">
              <p className="font-display text-xl sm:text-2xl font-bold text-[#00e5ff]">
                <AnimatedCounter target={200} suffix="+" />
              </p>
              <p className="mt-0.5 font-mono text-[10px] text-[#94a3b8]">
                VenueVerse Users
              </p>
            </div>
            <div className="ei-panel rounded-xl p-3">
              <p className="font-display text-xl sm:text-2xl font-bold text-[#f8fafc]">
                <AnimatedCounter target={300} suffix="+" />
              </p>
              <p className="mt-0.5 font-mono text-[10px] text-[#94a3b8]">
                DSA Solved
              </p>
            </div>
            <div className="ei-panel rounded-xl p-3">
              <p className="font-display text-xl sm:text-2xl font-bold text-[#10b981]">
                6
              </p>
              <p className="mt-0.5 font-mono text-[10px] text-[#94a3b8]">
                Shipped Platforms
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 min-w-0 flex justify-center lg:justify-end">
          <div
            onMouseMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              const nx = (e.clientX - r.left) / r.width - 0.5;
              const ny = (e.clientY - r.top) / r.height - 0.5;
              setTilt({ x: nx * 10, y: ny * -10 });
            }}
            onMouseLeave={() => setTilt({ x: 0, y: 0 })}
            className="relative w-full max-w-[420px] aspect-[3/4] rounded-3xl overflow-hidden border border-[var(--ei-cyan)]/30 bg-[#0b1220] shadow-[0_24px_80px_-20px_rgba(0,229,255,0.22)] transition-transform duration-300 ease-out"
            style={{
              transform: `perspective(1000px) rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)`,
            }}
          >
            <Image
              src="/profile/hero-cinematic.webp"
              alt="Satyam Mishra — Software Engineer and Full Stack Developer"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 420px"
              className="object-cover object-[center_28%] transition-transform duration-500"
              style={{
                transform: `scale(1.03) translate3d(${tilt.x * -0.8}px, ${tilt.y * 0.8}px, 0)`,
              }}
            />

            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#050811] via-[#050811]/60 to-transparent"
            />

            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 rounded-2xl border border-white/10 bg-[#050811]/85 px-4 py-2.5 backdrop-blur-md">
              <div>
                <p className="font-display text-xs font-semibold text-[#f8fafc]">
                  Satyam Mishra
                </p>
                <p className="font-mono text-[10px] text-[#00e5ff]">
                  Lead Developer &middot; VenueVerse
                </p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] text-emerald-400">
                <Users size={11} />
                200+ Users
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
