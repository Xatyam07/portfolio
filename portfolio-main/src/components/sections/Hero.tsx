"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { Github, Linkedin, Mail, Volume2, Pause, Square, ArrowDown } from "lucide-react";
import { personalInfo } from "~/data/personal";

const TOTAL_SCROLL_FRAMES = 600;
const VIDEO_FPS = 60;
const LOCAL_BLADE_COUNT = 11;

const CHAPTERS = [
  {
    id: "01",
    tag: "#01",
    shortLabel: "Full-Stack",
    label: "Full-Stack Engineering",
    headline: "From architecture to production.",
    description:
      "I build complete applications, connecting thoughtful interfaces with reliable APIs, databases and deployment workflows.",
    scrollMid: 0.19,
    copperGlow: "rgba(244, 119, 54, 0.24)",
    blueGlow: "rgba(18, 104, 134, 0.34)",
  },
  {
    id: "02",
    tag: "#02",
    shortLabel: "Artificial Intelligence",
    label: "Artificial Intelligence",
    headline: "Intelligence with purpose.",
    description:
      "I develop intelligent applications that turn complex information into meaningful digital experiences.",
    scrollMid: 0.4,
    copperGlow: "rgba(244, 119, 54, 0.18)",
    blueGlow: "rgba(18, 104, 134, 0.42)",
  },
  {
    id: "03",
    tag: "#03",
    shortLabel: "Cybersecurity",
    label: "Cybersecurity",
    headline: "Security built into the system.",
    description:
      "I approach software engineering with authentication, secure architecture and responsible data handling in mind.",
    scrollMid: 0.6,
    copperGlow: "rgba(244, 119, 54, 0.26)",
    blueGlow: "rgba(18, 104, 134, 0.28)",
  },
  {
    id: "04",
    tag: "#04",
    shortLabel: "Cloud & Real-Time",
    label: "Cloud & Real-Time Systems",
    headline: "Connected. Responsive. Reliable.",
    description:
      "I build cloud-connected applications with real-time communication and dependable backend services.",
    scrollMid: 0.82,
    copperGlow: "rgba(244, 119, 54, 0.22)",
    blueGlow: "rgba(18, 104, 134, 0.38)",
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
  const pendingTimeRef = useRef<number>(0);
  const glassLayerRef = useRef<HTMLDivElement>(null);
  const localBlindsRef = useRef<HTMLDivElement>(null);
  const bladeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const entranceRef = useRef<HTMLDivElement>(null);
  const mainStageRef = useRef<HTMLDivElement>(null);
  const mediaLayerRef = useRef<HTMLDivElement>(null);

  const progressRef = useRef<number>(0);
  const pointerXRef = useRef<number>(-1);
  const smoothPointerXRef = useRef<number>(-1);
  const metricsRef = useRef<{ top: number; range: number; vw: number }>({
    top: 0,
    range: 1,
    vw: 1440,
  });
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
    const updateMetrics = () => {
      const el = heroRef.current;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY;
        const range = Math.max(1, el.offsetHeight - vh);
        metricsRef.current = { top, range, vw };
      } else {
        metricsRef.current.vw = vw;
      }
    };
    const t = setTimeout(() => {
      updateRM();
      updateMetrics();
    }, 0);
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(updateMetrics) : null;
    if (ro && heroRef.current) ro.observe(heroRef.current);
    mq.addEventListener("change", updateRM);
    window.addEventListener("resize", updateMetrics, { passive: true });
    return () => {
      clearTimeout(t);
      ro?.disconnect();
      mq.removeEventListener("change", updateRM);
      window.removeEventListener("resize", updateMetrics);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Coordinated V11 60 FPS all-intra scrubber + 3-state seamless glass & local blinds scheduler
  useEffect(() => {
    if (reducedMotion) {
      if (glassLayerRef.current) {
        glassLayerRef.current.style.opacity = "0";
      }
      if (localBlindsRef.current) {
        localBlindsRef.current.style.opacity = "0";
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

    const seekVideoToLatest = () => {
      const v = videoRef.current;
      if (!v || v.readyState < 2 || videoError) return;
      const target = pendingTimeRef.current;
      if (!v.seeking && Math.abs(target - v.currentTime) >= 0.008) {
        v.currentTime = target;
      }
    };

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
        if (Math.abs(dx) > 0.0015) {
          smoothPointerXRef.current += dx * 0.28;
          needsMoreFrames = true;
        } else {
          smoothPointerXRef.current = pointerXRef.current;
        }
      }

      // State C Timeline:
      // 0%: State A/B opaque glass + local 11-blade cursor interaction
      // 0-15%: vertical blinds & glass progressively open
      // 15-25%+: portrait 100% visible, all glass divisions gone
      // 25-100%: 60 FPS bidirectional head rotation + chapters
      const scrollReveal = Math.min(1, Math.max(0, p / 0.15));
      const entranceOpacity = Math.max(0, 1 - p / 0.14);
      const mainOpacity = Math.min(1, Math.max(0, (p - 0.1) / 0.1));
      const exitOpacity = p > 0.95 ? Math.max(0.2, 1 - (p - 0.95) / 0.05) : 1;

      const vw = Math.max(360, metricsRef.current.vw);
      const zoneWidthPx = vw >= 768 ? 418 : 308;
      const halfZonePct = ((zoneWidthPx * 0.5) / vw) * 100;
      const clearHalfPct = halfZonePct * 0.56;
      const px = smoothPointerXRef.current;

      if (mediaLayerRef.current && glassLayerRef.current && localBlindsRef.current) {
        if (scrollReveal > 0.01) {
          // STATE C: Scroll-to-open transition (0-15% -> full clarity at 15-25%)
          const revealMask =
            scrollReveal >= 0.98
              ? "none"
              : `linear-gradient(90deg, rgba(0,0,0,${scrollReveal.toFixed(3)}) 0%, rgba(0,0,0,${Math.min(1, scrollReveal * 1.25).toFixed(3)}) 58%, rgba(0,0,0,${scrollReveal.toFixed(3)}) 100%)`;
          mediaLayerRef.current.style.opacity = String(
            Math.min(1, scrollReveal * 1.15) * exitOpacity
          );
          mediaLayerRef.current.style.maskImage = revealMask;
          mediaLayerRef.current.style.webkitMaskImage = revealMask;

          glassLayerRef.current.style.opacity = String(Math.max(0, 1 - scrollReveal));
          glassLayerRef.current.style.maskImage = "none";
          glassLayerRef.current.style.webkitMaskImage = "none";

          localBlindsRef.current.style.opacity = "0";
        } else if (px >= 0) {
          // STATE B: Local 11-blade vertical blinds ONLY around cursor X
          const cx = px * 100;
          const oL = Math.max(0, cx - halfZonePct).toFixed(2);
          const iL = Math.max(0, cx - clearHalfPct).toFixed(2);
          const iR = Math.min(100, cx + clearHalfPct).toFixed(2);
          const oR = Math.min(100, cx + halfZonePct).toFixed(2);

          const portraitMask = `linear-gradient(90deg, transparent 0%, transparent ${oL}%, #000 ${iL}%, #000 ${iR}%, transparent ${oR}%, transparent 100%)`;
          mediaLayerRef.current.style.opacity = "1";
          mediaLayerRef.current.style.maskImage = portraitMask;
          mediaLayerRef.current.style.webkitMaskImage = portraitMask;

          const glassMask = `linear-gradient(90deg, #000 0%, #000 ${oL}%, transparent ${iL}%, transparent ${iR}%, #000 ${oR}%, #000 100%)`;
          glassLayerRef.current.style.opacity = "1";
          glassLayerRef.current.style.maskImage = glassMask;
          glassLayerRef.current.style.webkitMaskImage = glassMask;

          localBlindsRef.current.style.opacity = "1";
          localBlindsRef.current.style.transform = `translate3d(calc(${cx.toFixed(2)}vw - 50%), 0, 0)`;

          const mid = (LOCAL_BLADE_COUNT - 1) / 2;
          for (let i = 0; i < LOCAL_BLADE_COUNT; i++) {
            const blade = bladeRefs.current[i];
            if (!blade) continue;
            const normDist = Math.abs(i - mid) / mid; // 0 at center, 1 at outer edge
            const scaleX = 0.14 + Math.pow(normDist, 1.25) * 0.82;
            const rotY = (i - mid) * 2.2 * (1 - normDist * 0.35);
            blade.style.transform = `scaleX(${scaleX.toFixed(3)}) rotateY(${rotY.toFixed(1)}deg)`;
          }
        } else {
          // STATE A: Seamless opaque frosted glass, 0% portrait, 0 visible blades
          mediaLayerRef.current.style.opacity = "0";
          glassLayerRef.current.style.opacity = "1";
          glassLayerRef.current.style.maskImage = "none";
          glassLayerRef.current.style.webkitMaskImage = "none";
          localBlindsRef.current.style.opacity = "0";
        }
      }

      if (entranceRef.current) {
        entranceRef.current.style.opacity = String(entranceOpacity);
        entranceRef.current.style.transform = `translate3d(0, ${(-p * 140).toFixed(1)}px, 0)`;
        entranceRef.current.style.pointerEvents = entranceOpacity > 0.1 ? "auto" : "none";
      }

      if (mainStageRef.current) {
        mainStageRef.current.style.opacity = String(mainOpacity * exitOpacity);
        mainStageRef.current.style.pointerEvents = mainOpacity > 0.2 ? "auto" : "none";
      }

      // Exact 600-frame Scroll-to-Time Mapping: frameIndex = clamp(round(p * 599), 0, 599)
      const frameIndex = Math.min(
        TOTAL_SCROLL_FRAMES - 1,
        Math.max(0, Math.round(p * (TOTAL_SCROLL_FRAMES - 1)))
      );
      const v = videoRef.current;
      const maxDur =
        v && Number.isFinite(v.duration) && v.duration > 0 ? v.duration - 0.002 : 9.983;
      pendingTimeRef.current = Math.min(maxDur, frameIndex / VIDEO_FPS);
      seekVideoToLatest();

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
      const { top, range } = metricsRef.current;
      const p = Math.min(1, Math.max(0, (window.scrollY - top) / range));
      progressRef.current = p;

      const idx = p < 0.3 ? 0 : p < 0.5 ? 1 : p < 0.7 ? 2 : 3;
      setActiveIdx((prev) => (prev === idx ? prev : idx));
      scheduleFrame();
    };

    const onPointerMove = (e: MouseEvent) => {
      if (window.matchMedia("(pointer: coarse)").matches) return;
      if (progressRef.current >= 0.15) return;
      pointerXRef.current = e.clientX / Math.max(1, metricsRef.current.vw);
      scheduleFrame();
    };

    const onTouch = (e: TouchEvent) => {
      if (progressRef.current >= 0.15) return;
      const t = e.touches[0];
      if (!t) return;
      pointerXRef.current = t.clientX / Math.max(1, metricsRef.current.vw);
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
    const heroEl = heroRef.current;
    if (heroEl) io.observe(heroEl);

    const vEl = videoRef.current;
    vEl?.addEventListener("seeked", seekVideoToLatest);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", onPointerMove, { passive: true });
    heroEl?.addEventListener("touchstart", onTouch, { passive: true });
    heroEl?.addEventListener("touchmove", onTouch, { passive: true });
    heroEl?.addEventListener("touchend", onPointerLeave, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);
    window.addEventListener("blur", onPointerLeave);
    document.addEventListener("visibilitychange", onVisChange);

    return () => {
      io.disconnect();
      vEl?.removeEventListener("seeked", seekVideoToLatest);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onPointerMove);
      heroEl?.removeEventListener("touchstart", onTouch);
      heroEl?.removeEventListener("touchmove", onTouch);
      heroEl?.removeEventListener("touchend", onPointerLeave);
      document.removeEventListener("mouseleave", onPointerLeave);
      window.removeEventListener("blur", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisChange);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
    };
  }, [reducedMotion, videoError]);

  const handleVideoReady = useCallback(() => {
    setVideoReady(true);
    const v = videoRef.current;
    if (v && !v.seeking) {
      try {
        const frameIndex = Math.min(
          TOTAL_SCROLL_FRAMES - 1,
          Math.max(0, Math.round(progressRef.current * (TOTAL_SCROLL_FRAMES - 1)))
        );
        const maxDur =
          Number.isFinite(v.duration) && v.duration > 0 ? v.duration - 0.002 : 9.983;
        const target = Math.min(maxDur, frameIndex / VIDEO_FPS);
        pendingTimeRef.current = target;
        v.currentTime = target;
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
        {/* LAYER 1: Bright Cinematic Atmospheric Background (teal-blue & copper-orange) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background:
              "radial-gradient(64% 74% at 72% 48%, rgba(244, 119, 54, 0.24), transparent 66%), radial-gradient(62% 72% at 22% 44%, rgba(18, 104, 134, 0.36), transparent 70%), radial-gradient(50% 60% at 50% 50%, rgba(16, 29, 53, 0.5), transparent 80%), #0D0D10",
          }}
        />

        {/* LAYER 2: V10 All-Intra 60 FPS Video + Poster (smooth fade on cursor exit) */}
        <div
          ref={mediaLayerRef}
          style={{ opacity: 0 }}
          className="pointer-events-none absolute inset-0 z-10 overflow-hidden transition-opacity duration-250 ease-out"
        >
          <Image
            src="/animations/portrait-v8/desktop/frame-0000.webp"
            alt="Satyam Mishra"
            fill
            priority
            unoptimized
            sizes="100vw"
            className={`object-cover object-[62%_14%] md:object-[54%_14%] select-none ${
              videoReady && !reducedMotion && !videoError ? "opacity-0" : "opacity-100"
            }`}
          />

          {!reducedMotion && !videoError && (
            <video
              ref={videoRef}
              src="/videos/portrait_scroll_60fps_v11.mp4"
              poster="/animations/portrait-v8/desktop/frame-0000.webp"
              muted
              playsInline
              preload="auto"
              onCanPlay={handleVideoReady}
              onLoadedData={handleVideoReady}
              onError={() => setVideoError(true)}
              aria-hidden="true"
              className={`h-full w-full object-cover object-[62%_14%] md:object-[54%_14%] select-none ${
                videoReady ? "opacity-100" : "opacity-0"
              }`}
            />
          )}

          {/* Subtle left typography readability gradient without darkening face/hair */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(8,10,16,0.70) 0%, rgba(8,10,16,0.30) 26%, transparent 48%)",
            }}
          />

          {/* Bright chapter-aware teal & copper atmosphere */}
          <div
            aria-hidden="true"
            className="absolute inset-0 transition-opacity duration-500"
            style={{
              background: `radial-gradient(55% 65% at 68% 45%, ${chapter.copperGlow}, transparent 68%), radial-gradient(55% 65% at 22% 48%, ${chapter.blueGlow}, transparent 72%)`,
            }}
          />

          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#080A10]/70 to-transparent"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#080A10] via-[#080A10]/65 to-transparent"
          />
        </div>

        {/* LAYER 3: ONE Continuous Seamless Opaque Frosted-Glass Surface (zero vertical lines!) */}
        <div
          ref={glassLayerRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-250 ease-out"
          style={{
            background: [
              "radial-gradient(58% 68% at 18% 46%, rgba(8, 127, 140, 0.34), transparent 72%)",
              "radial-gradient(56% 68% at 78% 48%, rgba(244, 117, 53, 0.28), transparent 70%)",
              "radial-gradient(60% 60% at 50% 50%, rgba(16, 18, 25, 0.48), transparent 80%)",
              "radial-gradient(110% 110% at 50% 50%, transparent 55%, rgba(8, 10, 16, 0.65) 100%)",
              "rgba(12, 15, 22, 0.88)",
            ].join(", "),
          }}
        >
          {/* Subtle fine satin-glass grain */}
          <div
            className="absolute inset-0 opacity-[0.035]"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 160 160' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
            }}
          />
        </div>

        {/* STATE B: 11 Local Vertical Glass Blades (only visible inside cursor interaction zone) */}
        <div
          ref={localBlindsRef}
          aria-hidden="true"
          className="pointer-events-none fixed md:absolute inset-y-0 left-0 z-25 flex w-[308px] md:w-[418px] transition-opacity duration-250 ease-out"
          style={{
            opacity: 0,
            perspective: "900px",
            maskImage:
              "linear-gradient(90deg, transparent 0%, #000 18%, #000 82%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(90deg, transparent 0%, #000 18%, #000 82%, transparent 100%)",
          }}
        >
          {Array.from({ length: LOCAL_BLADE_COUNT }).map((_, i) => (
            <div
              key={i}
              ref={(el) => {
                bladeRefs.current[i] = el;
              }}
              className="h-full flex-1 origin-center border-r border-white/[0.08]"
              style={{
                background:
                  "linear-gradient(180deg, rgba(16,20,30,0.72) 0%, rgba(10,13,20,0.52) 50%, rgba(16,20,30,0.74) 100%)",
                boxShadow: "inset 1px 0 0 rgba(255,255,255,0.06)",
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

            <div className="max-w-xl space-y-2 text-sm sm:text-base leading-relaxed text-[#F5F3EA]/85">
              <p>
                Full-Stack Developer &amp; Computer Science Engineer building
                production AI, cybersecurity, and real-time systems &mdash;
                including VenueVerse, serving 200+ registered users.
              </p>
              <p className="font-mono text-xs text-[#F47736]/90">
                Move your cursor to part the glass &mdash; scroll to explore.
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
