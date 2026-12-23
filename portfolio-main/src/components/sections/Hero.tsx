"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { Github, Linkedin, Mail, Volume2, Pause, Square, ArrowDown } from "lucide-react";
import { personalInfo } from "~/data/personal";

const CHAPTERS = [
  {
    id: "01",
    tag: "#01",
    shortLabel: "Full-Stack",
    label: "Full-Stack Engineering",
    headline: "From architecture to production.",
    description:
      "I build complete applications, connecting thoughtful interfaces with reliable APIs, databases and deployment workflows.",
    scrollMid: 0.29,
    copperGlow: "rgba(244, 119, 54, 0.22)",
    blueGlow: "rgba(18, 59, 80, 0.36)",
  },
  {
    id: "02",
    tag: "#02",
    shortLabel: "AI Systems",
    label: "AI Systems",
    headline: "Intelligence with purpose.",
    description:
      "I develop intelligent applications that combine machine learning, automation and practical problem-solving to create meaningful digital experiences.",
    scrollMid: 0.47,
    copperGlow: "rgba(244, 119, 54, 0.16)",
    blueGlow: "rgba(18, 59, 80, 0.44)",
  },
  {
    id: "03",
    tag: "#03",
    shortLabel: "Cybersecurity",
    label: "Cybersecurity",
    headline: "Security built into the system.",
    description:
      "I approach software development with secure architecture, authentication, threat awareness and responsible engineering practices.",
    scrollMid: 0.65,
    copperGlow: "rgba(244, 119, 54, 0.26)",
    blueGlow: "rgba(18, 59, 80, 0.3)",
  },
  {
    id: "04",
    tag: "#04",
    shortLabel: "Cloud & Real-Time",
    label: "Cloud & Real-Time Systems",
    headline: "Connected. Responsive. Reliable.",
    description:
      "I build cloud-connected applications with real-time communication, responsive infrastructure and dependable deployment workflows.",
    scrollMid: 0.83,
    copperGlow: "rgba(244, 119, 54, 0.2)",
    blueGlow: "rgba(18, 59, 80, 0.4)",
  },
] as const;

const INTRO_SPEECH =
  "Hi, I am Satyam Mishra, a Software Engineer and Full-Stack Developer specializing in AI Systems, Cybersecurity, and Cloud real-time architectures — including VenueVerse, serving over two hundred registered users.";

export function Hero() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [stripCount, setStripCount] = useState(44);
  const [videoReady, setVideoReady] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [speechState, setSpeechState] = useState<"idle" | "playing" | "paused">("idle");

  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const blindsContainerRef = useRef<HTMLDivElement>(null);
  const blindRefs = useRef<(HTMLDivElement | null)[]>([]);
  const entranceRef = useRef<HTMLDivElement>(null);
  const mainStageRef = useRef<HTMLDivElement>(null);
  const mediaLayerRef = useRef<HTMLDivElement>(null);

  const progressRef = useRef<number>(0);
  const pointerXRef = useRef<number>(-1);
  const smoothPointerXRef = useRef<number>(-1);
  const inViewRef = useRef<boolean>(true);
  const rafRef = useRef<number>(0);

  const chapter = CHAPTERS[activeIdx];

  const githubUrl =
    personalInfo.socials.find((s) => s.platform === "GitHub")?.url ??
    "https://github.com/Xatyam07";
  const linkedinUrl =
    personalInfo.socials.find((s) => s.platform === "LinkedIn")?.url ??
    "https://www.linkedin.com/in/satyam-mishra-786by4/";

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateRM = () => setReducedMotion(mq.matches);
    const updateSize = () => {
      const w = window.innerWidth;
      setStripCount(w >= 1024 ? 44 : w >= 768 ? 28 : 16);
    };
    const t = setTimeout(() => {
      updateRM();
      updateSize();
    }, 0);
    mq.addEventListener("change", updateRM);
    window.addEventListener("resize", updateSize, { passive: true });
    return () => {
      clearTimeout(t);
      mq.removeEventListener("change", updateRM);
      window.removeEventListener("resize", updateSize);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Coordinated scroll + pointer rAF scheduler (zero idle CPU)
  useEffect(() => {
    if (reducedMotion) {
      if (blindsContainerRef.current) {
        blindsContainerRef.current.style.opacity = "0";
      }
      if (mediaLayerRef.current) {
        mediaLayerRef.current.style.opacity = "1";
        mediaLayerRef.current.style.maskImage = "none";
        mediaLayerRef.current.style.webkitMaskImage = "none";
      }
      if (entranceRef.current) {
        entranceRef.current.style.opacity = "0";
        entranceRef.current.style.pointerEvents = "none";
      }
      if (mainStageRef.current) {
        mainStageRef.current.style.opacity = "1";
        mainStageRef.current.style.pointerEvents = "auto";
      }
      return;
    }

    const applyFrame = () => {
      rafRef.current = 0;
      if (!inViewRef.current || document.hidden) return;

      const p = progressRef.current;
      let needsMoreFrames = false;

      // Smooth horizontal-only (X) pointer interpolation
      if (pointerXRef.current < 0) {
        smoothPointerXRef.current = -1;
      } else if (smoothPointerXRef.current < 0) {
        smoothPointerXRef.current = pointerXRef.current;
      } else {
        const dx = pointerXRef.current - smoothPointerXRef.current;
        if (Math.abs(dx) > 0.002) {
          smoothPointerXRef.current += dx * 0.22;
          needsMoreFrames = true;
        } else {
          smoothPointerXRef.current = pointerXRef.current;
        }
      }

      const blindsOpen = Math.min(1, Math.max(0, p / 0.18));
      const entranceOpacity = Math.max(0, 1 - p / 0.14);
      const mainOpacity = Math.min(1, Math.max(0, (p - 0.1) / 0.1));
      const exitOpacity = p > 0.92 ? Math.max(0.2, 1 - (p - 0.92) / 0.08) : 1;
      const scrollPortraitReveal = Math.min(1, Math.max(0, p / 0.16));

      // LAYER 2: Independent Portrait Reveal Mask (0% visible initially, X-only vertical strips)
      if (mediaLayerRef.current) {
        const px = smoothPointerXRef.current;

        if (scrollPortraitReveal > 0.02) {
          // Scroll-controlled full-height reveal
          const mask =
            scrollPortraitReveal >= 0.9
              ? "none"
              : `linear-gradient(90deg, rgba(0,0,0,${scrollPortraitReveal.toFixed(3)}) 0%, rgba(0,0,0,${Math.min(1, scrollPortraitReveal * 1.25).toFixed(3)}) 58%, rgba(0,0,0,${scrollPortraitReveal.toFixed(3)}) 100%)`;
          mediaLayerRef.current.style.opacity = String(
            Math.min(1, scrollPortraitReveal * 1.15) * exitOpacity
          );
          mediaLayerRef.current.style.maskImage = mask;
          mediaLayerRef.current.style.webkitMaskImage = mask;
        } else if (px >= 0) {
          // Full-height vertical glassmorphism strip reveal driven strictly by cursor X
          const leftPct = Math.max(0, px * 100 - 11).toFixed(2);
          const midLeftPct = Math.max(0, px * 100 - 4).toFixed(2);
          const centerPct = (px * 100).toFixed(2);
          const midRightPct = Math.min(100, px * 100 + 4).toFixed(2);
          const rightPct = Math.min(100, px * 100 + 11).toFixed(2);
          const mask = `linear-gradient(90deg, transparent 0%, transparent ${leftPct}%, rgba(0,0,0,0.55) ${midLeftPct}%, #000 ${centerPct}%, rgba(0,0,0,0.55) ${midRightPct}%, transparent ${rightPct}%, transparent 100%)`;
          mediaLayerRef.current.style.opacity = "1";
          mediaLayerRef.current.style.maskImage = mask;
          mediaLayerRef.current.style.webkitMaskImage = mask;
        } else {
          // 100% hidden initially and when cursor exits
          mediaLayerRef.current.style.opacity = "0";
        }
      }

      // LAYER 3: Translucent Glassmorphism Blinds
      if (blindsContainerRef.current) {
        const visible = blindsOpen < 0.99;
        blindsContainerRef.current.style.opacity = visible
          ? String(1 - Math.max(0, (blindsOpen - 0.82) / 0.18))
          : "0";
      }

      if (blindsOpen < 0.99) {
        const px = smoothPointerXRef.current;
        const radius = 0.15;
        for (let i = 0; i < stripCount; i++) {
          const strip = blindRefs.current[i];
          if (!strip) continue;
          const center = (i + 0.5) / stripCount;
          let prox = 0;
          if (px >= 0) {
            const dist = Math.abs(center - px);
            if (dist < radius) {
              prox = Math.pow(1 - dist / radius, 1.5) * 0.72;
            }
          }
          const openAmount = Math.min(1, blindsOpen + prox * (1 - blindsOpen));
          const scaleX = Math.max(0, 0.96 - openAmount * 0.96);
          strip.style.transform = `scaleX(${scaleX.toFixed(3)})`;
        }
      }

      if (entranceRef.current) {
        entranceRef.current.style.opacity = String(entranceOpacity);
        entranceRef.current.style.transform = `translate3d(0, ${(-p * 120).toFixed(1)}px, 0)`;
        entranceRef.current.style.pointerEvents = entranceOpacity > 0.1 ? "auto" : "none";
      }

      if (mainStageRef.current) {
        mainStageRef.current.style.opacity = String(mainOpacity * exitOpacity);
        mainStageRef.current.style.pointerEvents = mainOpacity > 0.2 ? "auto" : "none";
      }

      // Scroll-scrubbed video head rotation
      const v = videoRef.current;
      if (v && v.readyState >= 2 && !videoError && p >= 0.14) {
        const videoProg = Math.min(1, Math.max(0, (p - 0.16) / 0.78));
        const duration =
          Number.isFinite(v.duration) && v.duration > 0 ? v.duration : 8;
        const desired = videoProg * (duration - 0.15);
        const diff = desired - v.currentTime;
        if (Math.abs(diff) > 0.03) {
          if (!v.seeking) {
            v.currentTime = v.currentTime + diff * 0.26;
          }
          needsMoreFrames = true;
        }
      }

      if (needsMoreFrames) {
        rafRef.current = requestAnimationFrame(applyFrame);
      }
    };

    const scheduleFrame = () => {
      if (!rafRef.current && inViewRef.current && !document.hidden) {
        rafRef.current = requestAnimationFrame(applyFrame);
      }
    };

    const onScroll = () => {
      const el = heroRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const range = Math.max(1, el.offsetHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, -rect.top / range));
      progressRef.current = p;

      const idx = p < 0.38 ? 0 : p < 0.56 ? 1 : p < 0.74 ? 2 : 3;
      setActiveIdx((prev) => (prev === idx ? prev : idx));
      scheduleFrame();
    };

    const onPointerMove = (e: MouseEvent) => {
      if (window.matchMedia("(pointer: coarse)").matches) return;
      if (progressRef.current >= 0.18) return;
      pointerXRef.current = e.clientX / Math.max(1, window.innerWidth);
      scheduleFrame();
    };

    const onPointerLeave = () => {
      pointerXRef.current = -1;
      scheduleFrame();
    };

    const onVisChange = () => {
      if (document.hidden && rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
        if (!entry.isIntersecting && rafRef.current) {
          cancelAnimationFrame(rafRef.current);
          rafRef.current = 0;
        } else if (entry.isIntersecting) {
          scheduleFrame();
        }
      },
      { threshold: 0 }
    );
    if (heroRef.current) io.observe(heroRef.current);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);
    window.addEventListener("blur", onPointerLeave);
    document.addEventListener("visibilitychange", onVisChange);

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeave);
      window.removeEventListener("blur", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisChange);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
    };
  }, [reducedMotion, videoError, stripCount]);

  const handleVideoReady = useCallback(() => {
    setVideoReady(true);
    const v = videoRef.current;
    if (v && !v.seeking) {
      try {
        const videoProg = Math.min(1, Math.max(0, (progressRef.current - 0.16) / 0.78));
        const duration =
          Number.isFinite(v.duration) && v.duration > 0 ? v.duration : 8;
        v.currentTime = videoProg * (duration - 0.15);
      } catch {}
    }
  }, []);

  const scrollToChapter = (idx: number) => {
    const el = heroRef.current;
    if (!el) return;
    const range = Math.max(1, el.offsetHeight - window.innerHeight);
    const heroTop = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top: heroTop + CHAPTERS[idx].scrollMid * range,
      behavior: "smooth",
    });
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
      className="relative w-full h-[380svh] bg-[#0D0D10]"
    >
      {/* PINNED 100svh CINEMATIC STAGE */}
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden flex flex-col justify-between">
        {/* LAYER 1: Atmospheric Background Lighting (always visible through translucent glass) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background:
              "radial-gradient(62% 72% at 72% 48%, rgba(244, 119, 54, 0.22), transparent 66%), radial-gradient(60% 70% at 22% 44%, rgba(18, 59, 80, 0.44), transparent 70%), #0D0D10",
          }}
        />

        {/* LAYER 2: Authentic Portrait & Video with Independent Reveal Mask (0% opacity initially!) */}
        <div
          ref={mediaLayerRef}
          style={{ opacity: 0 }}
          className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
        >
          <Image
            src="/profile/hero-cinematic-v5.webp"
            alt="Satyam Mishra"
            fill
            priority
            sizes="100vw"
            className={`object-cover object-[58%_18%] transition-opacity duration-500 select-none ${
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
              preload="metadata"
              onCanPlay={handleVideoReady}
              onLoadedData={handleVideoReady}
              onError={() => setVideoError(true)}
              aria-hidden="true"
              className={`h-full w-full object-cover object-[56%_18%] md:object-[60%_16%] transition-opacity duration-500 select-none ${
                videoReady ? "opacity-100" : "opacity-0"
              }`}
            />
          )}

          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, #0D0D10 0%, rgba(13,13,16,0.85) 28%, rgba(13,13,16,0.28) 56%, rgba(13,13,16,0.42) 100%)",
            }}
          />

          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(240px circle at 95% 91%, #0D0D10 0%, rgba(13,13,16,0.9) 42%, transparent 100%)",
            }}
          />

          <div
            aria-hidden="true"
            className="absolute inset-0 transition-opacity duration-500"
            style={{
              background: `radial-gradient(55% 65% at 65% 45%, ${chapter.copperGlow}, transparent 68%), radial-gradient(55% 65% at 25% 50%, ${chapter.blueGlow}, transparent 72%)`,
            }}
          />

          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#0D0D10]/85 to-transparent"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#0D0D10] via-[#0D0D10]/80 to-transparent"
          />
        </div>

        {/* LAYER 3: Translucent Smoked-Glassmorphism Vertical Blinds (lightweight GPU transforms) */}
        <div
          ref={blindsContainerRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 flex"
        >
          {Array.from({ length: stripCount }).map((_, i) => (
            <div
              key={i}
              ref={(el) => {
                blindRefs.current[i] = el;
              }}
              className="h-full flex-1 origin-center border-r border-[#F4F2EA]/[0.06]"
              style={{
                transform: "scaleX(0.96)",
                background:
                  "linear-gradient(180deg, rgba(16,18,26,0.62) 0%, rgba(12,13,19,0.44) 50%, rgba(16,18,26,0.64) 100%)",
                boxShadow: "inset 1px 0 0 rgba(255,255,255,0.03)",
              }}
            />
          ))}
        </div>

        {/* LAYER 4A: PHASE ONE ENTRANCE */}
        <div
          ref={entranceRef}
          className="absolute inset-0 z-30 flex flex-col justify-between pt-24 pb-7 px-6 md:px-12"
        >
          <div className="my-auto max-w-6xl space-y-6">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#24242B] bg-[#111217]/90 px-4 py-1.5 font-mono text-[11px] tracking-wide text-[#F4F2EA]/90">
              <span className="h-2 w-2 rounded-full bg-[#F47736]" />
              <span>Available for opportunities &middot; 2027 graduate</span>
            </div>

            <h1 className="font-display font-bold uppercase tracking-[-0.045em] leading-[0.86] text-[clamp(3.6rem,11.2vw,9.6rem)]">
              <span className="block text-[#F4F2EA]">SATYAM</span>
              <span className="block text-transparent [-webkit-text-stroke:1.5px_rgba(244,242,234,0.45)]">
                MISHRA.
              </span>
            </h1>

            <div className="max-w-xl space-y-2 text-sm sm:text-base leading-relaxed text-[#A4A3A8]">
              <p>
                I build intelligent software, scalable platforms and secure
                digital experiences.
              </p>
              <p className="font-mono text-xs text-[#F47736]/90">
                Move your cursor to reveal the portrait &mdash; scroll to explore.
              </p>
            </div>
          </div>

          <div className="w-full border-t border-[#24242B]/80 pt-4 flex items-center justify-between font-mono text-[11px] tracking-[0.14em] text-[#A4A3A8]">
            <span>Portfolio &middot; 2026</span>
            <span className="hidden sm:inline">Kanpur, India</span>
            <button
              type="button"
              onClick={() => scrollToChapter(0)}
              className="hover:text-[#F47736] transition-colors cursor-pointer"
            >
              Scroll to explore &darr;
            </button>
          </div>
        </div>

        {/* LAYER 4B: MAIN HERO & 4 CHAPTERS */}
        <div
          ref={mainStageRef}
          style={{ opacity: 0, pointerEvents: "none" }}
          className="relative z-30 w-full flex-1 flex flex-col justify-between pt-24 pb-6 px-6 md:px-12"
        >
          <div className="w-full flex-1 flex flex-col justify-between md:grid md:grid-cols-12 md:items-start gap-6">
            <div className="md:col-span-6 lg:col-span-5 space-y-5 pt-2 md:pt-6">
              <div className="space-y-1.5">
                <p className="font-mono text-xs tracking-[0.22em] uppercase text-[#F47736]">
                  Hey, welcome to
                </p>
                <div className="font-display font-bold tracking-[-0.04em] leading-[0.9] text-[clamp(3.1rem,6.5vw,5.8rem)]">
                  <span className="block text-[#F4F2EA]">Satyam</span>
                  <span className="block text-[#B7B6BC]">Builds.</span>
                </div>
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
                        {ch.tag}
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
                      className={`group flex items-center gap-2.5 font-mono transition-all cursor-pointer ${
                        active
                          ? "text-base text-[#F47736] font-bold"
                          : "text-xs text-[#A4A3A8]/65 hover:text-[#F4F2EA]"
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
                className="w-full md:max-w-sm md:text-right space-y-2 pb-2 md:pb-6 transition-opacity duration-300"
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
