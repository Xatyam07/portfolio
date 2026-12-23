"use client";

import { useState, useEffect, useRef, useCallback } from "react";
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
    scrollMid: 0.08,
    copperGlow: "rgba(244, 119, 54, 0.2)",
    blueGlow: "rgba(18, 59, 80, 0.32)",
  },
  {
    id: "02",
    shortLabel: "AI Systems",
    label: "AI & Intelligent Systems",
    headline: "Intelligence with purpose.",
    description:
      "I develop AI-powered applications that turn complex information into practical, meaningful experiences.",
    scrollMid: 0.36,
    copperGlow: "rgba(244, 119, 54, 0.15)",
    blueGlow: "rgba(18, 59, 80, 0.42)",
  },
  {
    id: "03",
    shortLabel: "Cybersecurity",
    label: "Cybersecurity",
    headline: "Security built into the system.",
    description:
      "I approach software with security in mind, focusing on authentication, authorization, secure architecture and responsible data handling.",
    scrollMid: 0.62,
    copperGlow: "rgba(244, 119, 54, 0.25)",
    blueGlow: "rgba(18, 59, 80, 0.28)",
  },
  {
    id: "04",
    shortLabel: "Cloud & Real-Time",
    label: "Cloud & Real-Time Systems",
    headline: "Connected. Responsive. Reliable.",
    description:
      "I build cloud-deployed applications and real-time experiences using modern infrastructure, APIs and event-driven communication.",
    scrollMid: 0.88,
    copperGlow: "rgba(244, 119, 54, 0.18)",
    blueGlow: "rgba(18, 59, 80, 0.38)",
  },
] as const;

const INTRO_SPEECH =
  "Hi, I am Satyam Mishra, a Software Engineer and Full-Stack Developer specializing in AI Systems, Cybersecurity, and Cloud real-time architectures — including VenueVerse, serving over two hundred registered users.";

export function Hero() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [videoReady, setVideoReady] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [speechState, setSpeechState] = useState<"idle" | "playing" | "paused">("idle");

  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const progressRef = useRef<number>(0);

  const chapter = CHAPTERS[activeIdx];

  const githubUrl =
    personalInfo.socials.find((s) => s.platform === "GitHub")?.url ??
    "https://github.com/Xatyam07";
  const linkedinUrl =
    personalInfo.socials.find((s) => s.platform === "LinkedIn")?.url ??
    "https://www.linkedin.com/in/satyam-mishra-786by4/";

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    const t = setTimeout(update, 0);
    mq.addEventListener("change", update);
    return () => {
      clearTimeout(t);
      mq.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Unified bidirectional scroll listener + rAF video scrubbing (no autoplay)
  useEffect(() => {
    let raf = 0;

    const updateProgress = () => {
      const el = heroRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const range = Math.max(1, el.offsetHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, -rect.top / range));
      progressRef.current = p;

      const idx = p < 0.25 ? 0 : p < 0.5 ? 1 : p < 0.75 ? 2 : 3;
      setActiveIdx((prev) => (prev === idx ? prev : idx));
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });

    if (!reducedMotion && !videoError) {
      const tick = () => {
        const v = videoRef.current;
        const el = heroRef.current;
        if (v && el && v.readyState >= 2) {
          const rect = el.getBoundingClientRect();
          if (rect.bottom > 0 && rect.top <= window.innerHeight) {
            const duration =
              Number.isFinite(v.duration) && v.duration > 0 ? v.duration : 8;
            const desired = progressRef.current * (duration - 0.15);
            const diff = desired - v.currentTime;
            if (Math.abs(diff) > 0.025 && !v.seeking) {
              v.currentTime = v.currentTime + diff * 0.24;
            }
          }
        }
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reducedMotion, videoError]);

  const handleVideoReady = useCallback(() => {
    setVideoReady(true);
    const v = videoRef.current;
    if (v && !v.seeking) {
      try {
        const duration =
          Number.isFinite(v.duration) && v.duration > 0 ? v.duration : 8;
        v.currentTime = progressRef.current * (duration - 0.15);
      } catch {}
    }
  }, []);

  // Scroll smoothly to chapter's corresponding timeline position
  const scrollToChapter = (idx: number) => {
    const el = heroRef.current;
    if (!el) return;
    const range = Math.max(1, el.offsetHeight - window.innerHeight);
    const heroTop = el.getBoundingClientRect().top + window.scrollY;
    const targetY = heroTop + CHAPTERS[idx].scrollMid * range;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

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
      ref={heroRef}
      id="hero"
      className="relative w-full h-[320svh] bg-[#0D0D10]"
    >
      {/* STICKY 100svh CINEMATIC STAGE */}
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden flex flex-col justify-between">
        {/* LAYER 1: Full-Viewport Scroll-Scrubbed Video & Immediate Poster Fallback */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <Image
            src="/profile/hero-cinematic-v5.webp"
            alt="Satyam Mishra"
            fill
            priority
            sizes="100vw"
            className={`object-cover object-[58%_18%] transition-opacity duration-700 select-none ${
              videoReady && !reducedMotion && !videoError ? "opacity-0" : "opacity-100"
            }`}
          />

          {!reducedMotion && !videoError && (
            <video
              ref={videoRef}
              src="/videos/hero-cinematic-v6.mp4"
              poster="/profile/hero-cinematic-v5.webp"
              muted
              playsInline
              preload="auto"
              onCanPlay={handleVideoReady}
              onLoadedData={handleVideoReady}
              onError={() => setVideoError(true)}
              aria-label="Scroll-driven cinematic portrait of Satyam Mishra"
              className={`h-full w-full object-cover object-[56%_18%] md:object-[60%_16%] transition-opacity duration-700 select-none ${
                videoReady ? "opacity-100" : "opacity-0"
              }`}
            />
          )}

          {/* Left negative-space gradient for crisp typography */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, #0D0D10 0%, rgba(13,13,16,0.86) 28%, rgba(13,13,16,0.32) 55%, rgba(13,13,16,0.45) 100%)",
            }}
          />

          {/* Localized soft dark corner blend for lower-right watermark integration */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(240px circle at 95% 91%, #0D0D10 0%, rgba(13,13,16,0.9) 42%, transparent 100%)",
            }}
          />

          {/* Chapter-responsive atmospheric lighting */}
          <div
            aria-hidden="true"
            className="absolute inset-0 transition-all duration-700"
            style={{
              background: `radial-gradient(55% 65% at 65% 45%, ${chapter.copperGlow}, transparent 68%), radial-gradient(55% 65% at 25% 50%, ${chapter.blueGlow}, transparent 72%)`,
            }}
          />

          {/* Seamless top & bottom edge feathering */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#0D0D10]/85 to-transparent"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#0D0D10] via-[#0D0D10]/80 to-transparent"
          />
        </div>

        {/* LAYER 2: Foreground Editorial Typography & Chapter Controls */}
        <div className="relative z-10 w-full flex-1 flex flex-col justify-between pt-24 pb-6 px-6 md:px-12">
          <div className="w-full flex-1 flex flex-col justify-between md:grid md:grid-cols-12 md:items-start gap-6">
            {/* Left: Primary Editorial Identity & 4 Horizontal Chapter Selectors */}
            <div className="md:col-span-6 lg:col-span-5 space-y-5 pt-2 md:pt-6">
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

              <div
                role="tablist"
                aria-label="Engineering chapters"
                className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-3 pt-4 max-w-xl"
              >
                {CHAPTERS.map((ch, idx) => {
                  const active = idx === activeIdx;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => scrollToChapter(idx)}
                      className="group text-left cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#F47736]"
                    >
                      <span
                        className={`block h-px w-full mb-2 transition-colors duration-300 ${
                          active ? "bg-[#F47736]" : "bg-[#24242B] group-hover:bg-[#A4A3A8]/60"
                        }`}
                      />
                      <span
                        className={`block font-mono text-[10px] tracking-[0.14em] transition-colors ${
                          active ? "text-[#F47736]" : "text-[#A4A3A8]/75"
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

            {/* Right: Vertical Chapter Indicator + Lower-Right Active Chapter Description */}
            <div className="md:col-span-6 lg:col-span-7 flex flex-col justify-between items-start md:items-end md:h-full md:min-h-[66svh] gap-6">
              <div className="hidden md:flex flex-col items-end gap-3 pt-8">
                {CHAPTERS.map((ch, idx) => {
                  const active = idx === activeIdx;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => scrollToChapter(idx)}
                      aria-label={`Scroll to chapter ${ch.id}: ${ch.label}`}
                      className={`group flex items-center gap-2.5 font-mono text-xs transition-all cursor-pointer ${
                        active ? "text-[#F47736] font-bold" : "text-[#A4A3A8]/65 hover:text-[#F4F2EA]"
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
                <p className="text-xs sm:text-sm leading-relaxed text-[#F4F2EA]/85">
                  {chapter.description}
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Hero Controls */}
          <div className="w-full border-t border-[#24242B]/80 pt-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleAudio}
                data-cursor="LISTEN"
                className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.08em] text-[#F4F2EA]/90 hover:text-[#F47736] transition-colors cursor-pointer"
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

            <a
              href="#journey"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.14em] uppercase text-[#A4A3A8] hover:text-[#F47736] transition-colors"
            >
              <span>Scroll to explore</span>
              <ArrowDown size={12} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
