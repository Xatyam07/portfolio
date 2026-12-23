"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowDownRight, Download, Github, Linkedin } from "lucide-react";
import { personalInfo } from "~/data/personal";

export function Hero() {
  const [cursor, setCursor] = useState({ x: 68, y: 48 });

  const githubUrl =
    personalInfo.socials.find((s) => s.platform === "GitHub")?.url ??
    "https://github.com/Xatyam07";
  const linkedinUrl =
    personalInfo.socials.find((s) => s.platform === "LinkedIn")?.url ??
    "https://www.linkedin.com/in/satyam-mishra-786by4/";

  const handlePointerMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setCursor({ x, y });
  };

  return (
    <section
      id="hero"
      onMouseMove={handlePointerMove}
      className="relative min-h-[100svh] flex flex-col justify-between bg-[#0a0a0f] pt-24 pb-8 px-5 md:px-10 overflow-hidden"
    >
      {/* Subtle architectural vertical lines (ambient texture, never covering subject) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to right, rgba(245,242,234,0.03) 0px, rgba(245,242,234,0.03) 1px, transparent 1px, transparent 64px)",
        }}
      />

      {/* Warm cursor-responsive ambient studio glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(520px circle at ${cursor.x}% ${cursor.y}%, rgba(245, 158, 11, 0.14), transparent 65%)`,
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl w-full flex-1 flex items-center py-6">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left: Dominant Editorial Typography */}
          <div className="lg:col-span-7 min-w-0 space-y-6">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#f5f2ea]/15 bg-[#111118]/80 px-4 py-1.5 font-mono text-[11px] tracking-wide text-[#f5f2ea]/85">
              <span className="h-2 w-2 rounded-full bg-[#f59e0b]" />
              <span>Available for work &middot; 2027 grad</span>
            </div>

            <h1 className="font-display font-bold uppercase tracking-[-0.04em] leading-[0.88] text-[clamp(3.35rem,9.2vw,7.5rem)]">
              <span className="block text-[#f5f2ea]">SATYAM</span>
              <span className="block editorial-outline">MISHRA</span>
            </h1>

            <div className="space-y-2.5 max-w-xl">
              <p className="font-mono text-xs sm:text-sm tracking-wide text-[#f59e0b]">
                Software Engineer &middot; Full Stack Developer &middot; AI &amp; Cybersecurity
              </p>
              <p className="text-base sm:text-lg leading-relaxed text-[#f5f2ea]/70">
                Building intelligent applications, secure systems and meaningful
                digital experiences.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#works"
                className="inline-flex items-center gap-2 rounded-full bg-[#f5f2ea] px-6 py-3 text-xs sm:text-sm font-semibold text-[#0a0a0f] hover:bg-[#f59e0b] transition-colors"
              >
                Explore Works
                <ArrowDownRight size={15} />
              </a>

              <a
                href={personalInfo.resumeUrl}
                download="Satyam_Mishra_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-[#f5f2ea]/20 px-5 py-3 text-xs sm:text-sm font-medium text-[#f5f2ea] hover:border-[#f59e0b] hover:text-[#f59e0b] transition-colors"
              >
                <Download size={14} />
                Download Resume
              </a>

              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#f5f2ea]/15 text-[#f5f2ea]/70 hover:border-[#f59e0b] hover:text-[#f5f2ea] transition-colors"
              >
                <Github size={16} />
              </a>

              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#f5f2ea]/15 text-[#f5f2ea]/70 hover:border-[#f59e0b] hover:text-[#f5f2ea] transition-colors"
              >
                <Linkedin size={16} />
              </a>
            </div>
          </div>

          {/* Right: Photo 1 — Complete uncropped original photograph integrated cleanly */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[340px] sm:max-w-[380px] lg:max-w-[420px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-6 rounded-full bg-[#f59e0b]/10 blur-3xl"
              />
              <div className="relative overflow-hidden rounded-2xl">
                <Image
                  src="/profile/hero-cinematic.webp"
                  alt="Satyam Mishra"
                  width={1163}
                  height={1536}
                  priority
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 380px, 420px"
                  className="w-full h-auto max-h-[68vh] object-contain mx-auto"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#0a0a0f] to-transparent"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Editorial Bottom Strip */}
      <div className="relative z-10 mx-auto max-w-7xl w-full border-t border-[#f5f2ea]/10 pt-4 flex items-center justify-between font-mono text-[11px] tracking-[0.14em] text-[#f5f2ea]/50">
        <span>Portfolio, 2026</span>
        <span className="hidden sm:inline">Kanpur, India</span>
        <a href="#journey" className="hover:text-[#f5f2ea] transition-colors">
          Scroll &darr;
        </a>
      </div>
    </section>
  );
}
