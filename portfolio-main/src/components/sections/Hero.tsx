"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { Github, Linkedin, Mail, Volume2, Pause, Square, ArrowDown } from "lucide-react";
import { personalInfo } from "~/data/personal";

const CHAPTERS = [
  {
    id: "01",
    shortLabel: "Full-Stack",
    label: "Full-Stack Engineering",
    headline: "From architecture to production.",
    description:
      "I build complete applications, connecting thoughtful interfaces with reliable APIs, databases and deployment workflows.",
    copperGlow: "rgba(244, 119, 54, 0.22)",
    blueGlow: "rgba(18, 59, 80, 0.34)",
    shiftX: 0,
    scale: 1,
  },
  {
    id: "02",
    shortLabel: "AI Systems",
    label: "AI & Intelligent Systems",
    headline: "Intelligence with purpose.",
    description:
      "I develop AI-powered applications that turn complex information into practical, meaningful experiences.",
    copperGlow: "rgba(244, 119, 54, 0.16)",
    blueGlow: "rgba(18, 59, 80, 0.44)",
    shiftX: -8,
    scale: 1.02,
  },
  {
    id: "03",
    shortLabel: "Cybersecurity",
    label: "Cybersecurity",
    headline: "Security built into the system.",
    description:
      "I approach software with security in mind, focusing on authentication, authorization, secure architecture and responsible data handling.",
    copperGlow: "rgba(244, 119, 54, 0.26)",
    blueGlow: "rgba(18, 59, 80, 0.3)",
    shiftX: 6,
    scale: 1.01,
  },
  {
    id: "04",
    shortLabel: "Cloud & Real-Time",
    label: "Cloud & Real-Time Systems",
    headline: "Connected. Responsive. Reliable.",
    description:
      "I build cloud-deployed applications and real-time experiences using modern infrastructure, APIs and event-driven communication.",
    copperGlow: "rgba(244, 119, 54, 0.2)",
    blueGlow: "rgba(18, 59, 80, 0.4)",
    shiftX: -4,
    scale: 1.025,
  },
] as const;

const INTRO_SPEECH =
  "Hi, I am Satyam Mishra, a Software Engineer and Full-Stack Developer specializing in AI Systems, Cybersecurity, and Cloud real-time architectures — including VenueVerse, serving over two hundred registered users.";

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
    setParallax({ x: nx * 14, y: ny * 10 });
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
      className="relative w-full min-h-[100svh] bg-[#0D0D10] overflow-hidden flex flex-col justify-between"
    >
      {/* LAYER 1: Full-Screen Atmospheric Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-all duration-700"
        style={{
          background: `radial-gradient(62% 72% at 68% 45%, ${chapter.copperGlow}, transparent 68%), radial-gradient(58% 68% at 24% 48%, ${chapter.blueGlow}, transparent 70%), #0D0D10`,
        }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 film-grain opacity-50" />

      {/* LAYER 2 (Desktop & Tablet): Dominant Full-Height Integrated Cinematic Portrait Stage */}
      <div
        aria-hidden="false"
        className="hidden md:flex pointer-events-none absolute inset-0 items-end justify-center overflow-hidden"
      >
        <div
          className="relative h-[94svh] aspect-[3/4] transition-transform duration-700 ease-out"
          style={{
            transform: `translate3d(${10 + chapter.shiftX + parallax.x}%, ${parallax.y}px, 0) scale(${chapter.scale})`,
            WebkitMaskImage:
              "radial-gradient(ellipse 76% 86% at 50% 46%, #000 54%, rgba(0,0,0,0.8) 72%, transparent 98%)",
            maskImage:
              "radial-gradient(ellipse 76% 86% at 50% 46%, #000 54%, rgba(0,0,0,0.8) 72%, transparent 98%)",
          }}
        >
          <Image
            src="/profile/hero-cinematic-v5.webp"
            alt="Satyam Mishra"
            fill
            priority
            sizes="(max-width: 1280px) 72vh, 80vh"
            className="object-contain object-bottom select-none"
          />
          {/* Seamless 4-edge feathering to eliminate any vertical/horizontal boundary */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-28 bg-gradient-to-r from-[#0D0D10] via-[#0D0D10]/70 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-28 bg-gradient-to-l from-[#0D0D10] via-[#0D0D10]/70 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#0D0D10] via-[#0D0D10]/60 to-transparent"
          />
        </div>
        {/* Seamless bottom fade into next section */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0D0D10] via-[#0D0D10]/70 to-transparent"
        />
      </div>

      {/* LAYER 3: Foreground Editorial Composition */}
      <div className="relative z-10 w-full flex-1 flex flex-col justify-between pt-24 pb-6 px-6 md:px-12">
        {/* Upper & Middle Stage */}
        <div className="w-full flex-1 flex flex-col justify-between md:grid md:grid-cols-12 md:items-start gap-6">
          {/* Upper-Left: Editorial Typography & Four Compact Horizontal Capability Selectors */}
          <div className="md:col-span-6 lg:col-span-5 space-y-5 pt-2 md:pt-4">
            <div className="space-y-1.5">
              <p className="font-mono text-xs tracking-[0.22em] uppercase text-[#F47736]">
                Hey, I&apos;m
              </p>
              <h1 className="font-display font-bold tracking-[-0.04em] leading-[0.9] text-[clamp(3.1rem,6.5vw,5.8rem)]">
                <span className="block text-[#F4F2EA]">Satyam</span>
                <span className="block text-[#B7B6BC]">Mishra.</span>
              </h1>
              <p className="pt-2 font-mono text-xs sm:text-sm tracking-[0.08em] text-[#A4A3A8]">
                Software Engineer &middot; Full-Stack Developer
              </p>
            </div>

            {/* Mobile Art-Directed Full-Width Integrated Portrait */}
            <div className="md:hidden relative w-full max-w-[390px] mx-auto -my-2">
              <div
                className="relative w-full aspect-[3/4]"
                style={{
                  WebkitMaskImage:
                    "radial-gradient(ellipse 80% 84% at 50% 45%, #000 58%, transparent 98%)",
                  maskImage:
                    "radial-gradient(ellipse 80% 84% at 50% 45%, #000 58%, transparent 98%)",
                }}
              >
                <Image
                  src="/profile/hero-cinematic-v5.webp"
                  alt="Satyam Mishra"
                  fill
                  priority
                  sizes="92vw"
                  className="object-contain object-top select-none"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-[#0D0D10] to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-[#0D0D10] to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-[#0D0D10] to-transparent"
                />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0D0D10] to-transparent"
              />
            </div>

            {/* Four Compact Horizontal Capability Selectors (No rectangular dashboard cards) */}
            <div
              role="tablist"
              aria-label="Engineering chapters"
              className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-3 pt-2 max-w-xl"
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
                    className="group text-left cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#F47736]"
                  >
                    <span
                      className={`block h-px w-full mb-2 transition-colors duration-300 ${
                        active ? "bg-[#F47736]" : "bg-[#24242B] group-hover:bg-[#A4A3A8]/60"
                      }`}
                    />
                    <span
                      className={`block font-mono text-[10px] tracking-[0.14em] transition-colors ${
                        active ? "text-[#F47736]" : "text-[#A4A3A8]/65"
                      }`}
                    >
                      {ch.id}
                    </span>
                    <span
                      className={`block font-sans text-xs font-medium mt-0.5 transition-colors ${
                        active ? "text-[#F4F2EA]" : "text-[#A4A3A8] group-hover:text-[#F4F2EA]"
                      }`}
                    >
                      {ch.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Side: Vertical Chapter Indicator + Lower-Right Active Chapter Description */}
          <div className="md:col-span-6 lg:col-span-7 flex flex-col justify-between items-start md:items-end md:h-full md:min-h-[66svh] gap-6">
            {/* Right-edge Vertical Chapter Indicator (Desktop) */}
            <div className="hidden md:flex flex-col items-end gap-3 pt-8">
              {CHAPTERS.map((ch, idx) => {
                const active = idx === activeIdx;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    aria-label={`Select chapter ${ch.id}: ${ch.label}`}
                    className={`group flex items-center gap-2.5 font-mono text-xs transition-all cursor-pointer ${
                      active ? "text-[#F47736] font-bold" : "text-[#A4A3A8]/55 hover:text-[#F4F2EA]"
                    }`}
                  >
                    <span
                      className={`text-[10px] tracking-widest uppercase transition-opacity ${
                        active ? "opacity-100" : "opacity-0 group-hover:opacity-75"
                      }`}
                    >
                      {ch.shortLabel}
                    </span>
                    <span
                      className={`h-px transition-all ${
                        active ? "w-7 bg-[#F47736]" : "w-3 bg-[#24242B] group-hover:w-5"
                      }`}
                    />
                    <span>{ch.id}</span>
                  </button>
                );
              })}
            </div>

            {/* Lower-Right Active Chapter Headline & Description */}
            <div
              key={chapter.id}
              className="w-full md:max-w-sm md:text-right space-y-2 pb-2 md:pb-6 transition-all duration-500"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#F47736]">
                {chapter.id} &mdash; {chapter.label}
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#F4F2EA]">
                {chapter.headline}
              </h2>
              <p className="text-xs sm:text-sm leading-relaxed text-[#F4F2EA]/80">
                {chapter.description}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Hero Controls */}
        <div className="w-full border-t border-[#24242B]/80 pt-4 flex flex-wrap items-center justify-between gap-4">
          {/* Bottom-left: Listen to my introduction */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleAudio}
              data-cursor="LISTEN"
              className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.08em] text-[#F4F2EA]/85 hover:text-[#F47736] transition-colors cursor-pointer"
            >
              {speechState === "playing" ? (
                <Pause size={13} className="text-[#F47736]" />
              ) : (
                <Volume2 size={13} className="text-[#F47736]" />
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
                className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[#24242B] text-[#A4A3A8] hover:text-[#F4F2EA] cursor-pointer"
              >
                <Square size={9} />
              </button>
            )}
          </div>

          {/* Bottom-center: GitHub · LinkedIn · Email */}
          <div className="flex items-center gap-4 font-mono text-[11px] tracking-[0.14em] uppercase text-[#A4A3A8]">
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex items-center gap-1.5 hover:text-[#F4F2EA] transition-colors"
            >
              <Github size={13} />
              <span className="hidden sm:inline">GitHub</span>
            </a>
            <span className="text-[#24242B]">&middot;</span>
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex items-center gap-1.5 hover:text-[#F4F2EA] transition-colors"
            >
              <Linkedin size={13} />
              <span className="hidden sm:inline">LinkedIn</span>
            </a>
            <span className="text-[#24242B]">&middot;</span>
            <a
              href={`mailto:${personalInfo.email}`}
              aria-label="Email"
              className="inline-flex items-center gap-1.5 hover:text-[#F4F2EA] transition-colors"
            >
              <Mail size={13} />
              <span className="hidden sm:inline">Email</span>
            </a>
          </div>

          {/* Bottom-right: Scroll to explore ↓ */}
          <a
            href="#journey"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.14em] uppercase text-[#A4A3A8] hover:text-[#F47736] transition-colors"
          >
            <span>Scroll to explore</span>
            <ArrowDown size={12} />
          </a>
        </div>
      </div>
    </section>
  );
}
