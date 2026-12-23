"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { Github, Linkedin, Mail, Volume2, Pause, Square, ArrowDown } from "lucide-react";
import { personalInfo } from "~/data/personal";

const CHAPTERS = [
  {
    id: "01",
    label: "Full-Stack Engineering",
    headline: "From architecture to production.",
    description:
      "I build complete applications, connecting thoughtful interfaces with reliable APIs, databases and deployment workflows.",
    glowColor: "rgba(255, 113, 56, 0.22)",
    secondaryGlow: "rgba(36, 92, 120, 0.18)",
    scale: 1,
  },
  {
    id: "02",
    label: "AI & Intelligent Systems",
    headline: "Intelligence with purpose.",
    description:
      "I develop AI-powered applications that solve practical problems through intelligent automation and multimodal analysis.",
    glowColor: "rgba(36, 92, 120, 0.28)",
    secondaryGlow: "rgba(255, 113, 56, 0.18)",
    scale: 1.02,
  },
  {
    id: "03",
    label: "Cybersecurity",
    headline: "Security by design.",
    description:
      "I approach software development with secure authentication, authorization, data protection and responsible engineering practices.",
    glowColor: "rgba(255, 113, 56, 0.24)",
    secondaryGlow: "rgba(36, 92, 120, 0.22)",
    scale: 1.01,
  },
  {
    id: "04",
    label: "Cloud & Real-Time Systems",
    headline: "Built to stay connected.",
    description:
      "I develop responsive, cloud-deployed applications with real-time communication and scalable system architecture.",
    glowColor: "rgba(36, 92, 120, 0.24)",
    secondaryGlow: "rgba(255, 113, 56, 0.2)",
    scale: 1.025,
  },
] as const;

const INTRO_SPEECH =
  "Hi, I am Satyam Mishra, a final-year Computer Science and Engineering student specializing in cybersecurity. I engineer full-stack web platforms, AI-powered threat detection systems, and real-time Android applications — including VenueVerse, serving over two hundred registered users.";

export function Hero() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [speechState, setSpeechState] = useState<"idle" | "playing" | "paused">("idle");

  const chapter = CHAPTERS[activeIdx];

  const githubUrl =
    personalInfo.socials.find((s) => s.platform === "GitHub")?.url ??
    "https://github.com/Xatyam07";
  const linkedinUrl =
    personalInfo.socials.find((s) => s.platform === "LinkedIn")?.url ??
    "https://www.linkedin.com/in/satyam-mishra-786by4/";

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx * 16, y: ny * 12 });
  }, []);

  const toggleAudio = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const synth = window.speechSynthesis;

    if (speechState === "playing") {
      synth.pause();
      setSpeechState("paused");
      return;
    }
    if (speechState === "paused") {
      synth.resume();
      setSpeechState("playing");
      return;
    }

    synth.cancel();
    const utter = new SpeechSynthesisUtterance(INTRO_SPEECH);
    utter.rate = 0.98;
    utter.pitch = 1;
    utter.onend = () => setSpeechState("idle");
    utter.onerror = () => setSpeechState("idle");
    synth.speak(utter);
    setSpeechState("playing");
  };

  const stopAudio = () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeechState("idle");
  };

  return (
    <section
      id="hero"
      onMouseMove={handleMouseMove}
      className="relative min-h-[100svh] flex flex-col justify-between bg-[#0B0B0F] pt-20 pb-7 px-5 md:px-10 overflow-hidden"
    >
      {/* Film grain & dynamic cinematic lighting */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 film-grain opacity-60" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-all duration-700"
        style={{
          background: `radial-gradient(620px circle at 72% 48%, ${chapter.glowColor}, transparent 62%), radial-gradient(520px circle at 25% 25%, ${chapter.secondaryGlow}, transparent 65%)`,
        }}
      />

      {/* Main Composition */}
      <div className="relative z-10 mx-auto max-w-7xl w-full flex-1 grid grid-cols-1 lg:grid-cols-12 items-center gap-8 py-4">
        {/* Left: Editorial Typography & Chapter Narrative */}
        <div className="lg:col-span-6 min-w-0 space-y-6 order-1">
          <div className="space-y-2">
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#FF7138]">
              Hey, I&apos;m
            </p>
            <h1 className="font-display font-bold tracking-[-0.04em] leading-[0.9] text-[clamp(3.1rem,7.2vw,6.2rem)] text-[#F4F2EA]">
              Satyam
              <span className="block editorial-outline">Mishra.</span>
            </h1>
            <p className="pt-1 font-display text-lg sm:text-xl font-medium text-[#A4A4A9]">
              Engineering ideas into reality.
            </p>
          </div>

          {/* Active Chapter Supporting Narrative */}
          <div className="border-l-2 border-[#FF7138] pl-4 space-y-1.5 max-w-lg min-h-[84px]">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#FF7138]">
              {chapter.id} &mdash; {chapter.label}
            </p>
            <p className="font-display text-base sm:text-lg font-semibold text-[#F4F2EA]">
              &ldquo;{chapter.headline}&rdquo;
            </p>
            <p className="text-sm leading-relaxed text-[#A4A4A9]">
              {chapter.description}
            </p>
          </div>

          {/* Four Engineering Capability Selectors */}
          <div
            role="tablist"
            aria-label="Engineering chapters"
            className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-w-xl pt-1"
          >
            {CHAPTERS.map((ch, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={ch.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveIdx(idx)}
                  className={`text-left px-3.5 py-2.5 rounded-lg border transition-all cursor-pointer font-mono text-xs ${
                    active
                      ? "border-[#FF7138] bg-[#111116] text-[#F4F2EA]"
                      : "border-[#24242B] bg-transparent text-[#A4A4A9] hover:border-[#F4F2EA]/30 hover:text-[#F4F2EA]"
                  }`}
                >
                  <span className={active ? "text-[#FF7138]" : "text-[#A4A4A9]/60"}>
                    {ch.id}
                  </span>{" "}
                  &mdash; {ch.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Center/Right: Seamless Integrated Full-Viewport Portrait (NO rectangular card boundary) */}
        <div className="lg:col-span-5 flex items-center justify-center order-2">
          <div
            className="relative w-full max-w-[340px] sm:max-w-[400px] lg:max-w-[450px] transition-transform duration-500 ease-out"
            style={{
              transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0) scale(${chapter.scale})`,
              WebkitMaskImage:
                "radial-gradient(ellipse 78% 82% at 50% 48%, #000 58%, transparent 100%)",
              maskImage:
                "radial-gradient(ellipse 78% 82% at 50% 48%, #000 58%, transparent 100%)",
            }}
          >
            <Image
              src="/profile/hero-cinematic.webp"
              alt="Satyam Mishra"
              width={1163}
              height={1536}
              priority
              sizes="(max-width: 640px) 90vw, (max-width: 1024px) 400px, 450px"
              className="w-full h-auto max-h-[68vh] object-contain mx-auto select-none"
            />
          </div>
        </div>

        {/* Far Right: Vertically Numbered Chapter Selector (Desktop) */}
        <div className="hidden lg:flex lg:col-span-1 flex-col items-end justify-center gap-4 order-3">
          {CHAPTERS.map((ch, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                aria-label={`Select chapter ${ch.id}: ${ch.label}`}
                className={`group flex items-center gap-2 font-mono text-xs transition-all cursor-pointer ${
                  active ? "text-[#FF7138] font-bold" : "text-[#A4A4A9]/50 hover:text-[#F4F2EA]"
                }`}
              >
                <span
                  className={`h-px transition-all ${
                    active ? "w-6 bg-[#FF7138]" : "w-2 bg-[#24242B] group-hover:w-4"
                  }`}
                />
                <span>{ch.id}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom Hero Controls */}
      <div className="relative z-10 mx-auto max-w-7xl w-full border-t border-[#24242B] pt-4 flex flex-wrap items-center justify-between gap-4">
        {/* Bottom-left: User-initiated Audio Intro */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleAudio}
            data-cursor="LISTEN"
            className="inline-flex items-center gap-2 rounded-full border border-[#24242B] bg-[#111116] px-4 py-1.5 font-mono text-[11px] text-[#F4F2EA] hover:border-[#FF7138] transition-colors cursor-pointer"
          >
            {speechState === "playing" ? (
              <Pause size={12} className="text-[#FF7138]" />
            ) : (
              <Volume2 size={12} className="text-[#FF7138]" />
            )}
            <span>
              {speechState === "playing"
                ? "Pause introduction"
                : speechState === "paused"
                  ? "Resume introduction"
                  : "Listen to my introduction"}
            </span>
          </button>
          {speechState !== "idle" && (
            <button
              type="button"
              onClick={stopAudio}
              aria-label="Stop audio introduction"
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#24242B] text-[#A4A4A9] hover:text-[#F4F2EA] cursor-pointer"
            >
              <Square size={10} />
            </button>
          )}
        </div>

        {/* Bottom-center: GitHub, LinkedIn, Email */}
        <div className="flex items-center gap-3">
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#24242B] text-[#A4A4A9] hover:border-[#FF7138] hover:text-[#F4F2EA] transition-colors"
          >
            <Github size={14} />
          </a>
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#24242B] text-[#A4A4A9] hover:border-[#FF7138] hover:text-[#F4F2EA] transition-colors"
          >
            <Linkedin size={14} />
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            aria-label="Email"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#24242B] text-[#A4A4A9] hover:border-[#FF7138] hover:text-[#F4F2EA] transition-colors"
          >
            <Mail size={14} />
          </a>
        </div>

        {/* Bottom-right: Scroll to explore */}
        <a
          href="#journey"
          className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.14em] uppercase text-[#A4A4A9] hover:text-[#FF7138] transition-colors"
        >
          <span>Scroll to explore</span>
          <ArrowDown size={12} />
        </a>
      </div>
    </section>
  );
}
