"use client";

import { useEffect, useRef, useState } from "react";

const POSTER_SRC = "/animations/portrait-v8/desktop/frame-0000.webp";
const SAFE_TIMEOUT_MS = 4500;

export function PortfolioLoader() {
  const [dismissed, setDismissed] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [completed, setCompleted] = useState(false);

  const percentRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cancelled = false;
    let rafId = 0;

    let targetPct = 25; // Milestone 1: hydration & shell mounted
    let currentPct = 0;
    let fontsDone = false;
    let posterDone = false;
    let videoDone = false;
    let hadCriticalFailure = false;
    let finishStarted = false;

    const recalcTarget = () => {
      let next = 25;
      if (fontsDone) next += 25;
      if (posterDone) next += 25;
      if (videoDone) next += 25;
      targetPct = Math.min(100, next);
    };

    const triggerExit = (success: boolean) => {
      if (finishStarted || cancelled) return;
      finishStarted = true;

      if (!success && labelRef.current) {
        labelRef.current.textContent = "ENTERING EXPERIENCE";
      }

      if (success) {
        setCompleted(true);
      }

      const holdMs = reducedMotion ? 80 : success ? 240 : 120;
      const exitDurationMs = reducedMotion ? 180 : 420;

      setTimeout(() => {
        if (cancelled) return;
        setExiting(true);
        setTimeout(() => {
          if (cancelled) return;
          if (rafId) cancelAnimationFrame(rafId);
          setDismissed(true);
        }, exitDurationMs);
      }, holdMs);
    };

    const checkAllReady = () => {
      if (fontsDone && posterDone && videoDone && !hadCriticalFailure) {
        targetPct = 100;
      }
    };

    // Milestone 2: Critical fonts
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready
        .then(() => {
          if (cancelled) return;
          fontsDone = true;
          recalcTarget();
          checkAllReady();
        })
        .catch(() => {
          if (cancelled) return;
          fontsDone = true;
          recalcTarget();
        });
    } else {
      fontsDone = true;
      recalcTarget();
    }

    // Milestone 3: Initial portrait poster
    const posterImg = new window.Image();
    posterImg.onload = () => {
      if (cancelled) return;
      posterDone = true;
      recalcTarget();
      checkAllReady();
    };
    posterImg.onerror = () => {
      if (cancelled) return;
      hadCriticalFailure = true;
      // Do not falsely report 100% when a critical asset fails
      triggerExit(false);
    };
    posterImg.src = POSTER_SRC;

    // Milestone 4: Hero 60 FPS video first frame readiness (not all 600 frames)
    const bindVideo = () => {
      const video = document.querySelector("#hero video") as HTMLVideoElement | null;
      if (!video) {
        // E.g. reducedMotion or Recruiter mode initial entry
        videoDone = true;
        recalcTarget();
        checkAllReady();
        return () => {};
      }
      if (video.readyState >= 2) {
        videoDone = true;
        recalcTarget();
        checkAllReady();
        return () => {};
      }
      const onReady = () => {
        if (cancelled) return;
        videoDone = true;
        recalcTarget();
        checkAllReady();
      };
      const onError = () => {
        if (cancelled) return;
        hadCriticalFailure = true;
        triggerExit(false);
      };
      video.addEventListener("loadeddata", onReady, { once: true });
      video.addEventListener("canplay", onReady, { once: true });
      video.addEventListener("error", onError, { once: true });
      return () => {
        video.removeEventListener("loadeddata", onReady);
        video.removeEventListener("canplay", onReady);
        video.removeEventListener("error", onError);
      };
    };

    const cleanupVideo = bindVideo();

    // Safe timeout so visitors are never trapped
    const safeTimer = setTimeout(() => {
      if (!finishStarted && !cancelled) {
        triggerExit(fontsDone && posterDone && videoDone && !hadCriticalFailure);
      }
    }, SAFE_TIMEOUT_MS);

    // Lightweight rAF loop updating DOM refs directly (0 React re-renders)
    const tick = () => {
      if (cancelled || finishStarted) return;

      const step = reducedMotion ? 100 : Math.max(0.8, (targetPct - currentPct) * 0.16);
      if (currentPct < targetPct) {
        currentPct = Math.min(targetPct, currentPct + step);
      }

      const display = Math.round(currentPct);
      if (percentRef.current) {
        percentRef.current.textContent = String(display);
      }
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${(currentPct / 100).toFixed(4)})`;
      }

      if (
        fontsDone &&
        posterDone &&
        videoDone &&
        !hadCriticalFailure &&
        currentPct >= 99.5
      ) {
        if (percentRef.current) percentRef.current.textContent = "100";
        if (barRef.current) barRef.current.style.transform = "scaleX(1)";
        triggerExit(true);
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      clearTimeout(safeTimer);
      cleanupVideo();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  if (dismissed) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Initializing portfolio"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050914] select-none transition-all duration-400 ease-out ${
        exiting ? "opacity-0 scale-[1.03] pointer-events-none" : "opacity-100 scale-100"
      }`}
    >
      <style>{`
        @keyframes v81-spin-cw {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes v81-spin-ccw {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        @media (prefers-reduced-motion: reduce) {
          .v81-ring-cw, .v81-ring-ccw {
            animation: none !important;
          }
        }
      `}</style>

      <div className="relative flex items-center justify-center w-52 h-52 sm:w-60 sm:h-60">
        {/* Subtle cinematic glow behind percentage */}
        <div
          aria-hidden="true"
          className="absolute inset-4 rounded-full pointer-events-none transition-opacity duration-300"
          style={{
            background:
              "radial-gradient(circle, rgba(18,104,134,0.22) 0%, rgba(244,119,54,0.12) 48%, transparent 72%)",
            opacity: completed ? 1 : 0.72,
          }}
        />

        {/* Outer ring — glowing teal-blue highlights (clockwise) */}
        <div
          aria-hidden="true"
          className="v81-ring-cw absolute inset-0 rounded-full"
          style={{
            border: "1.5px solid rgba(18, 104, 134, 0.22)",
            borderTopColor: "#00D9FF",
            borderRightColor: "rgba(18, 104, 134, 0.75)",
            boxShadow: completed
              ? "0 0 24px rgba(0, 217, 255, 0.45)"
              : "0 0 12px rgba(0, 217, 255, 0.18)",
            animation: "v81-spin-cw 2.6s linear infinite",
          }}
        />

        {/* Inner ring — copper-orange highlights (counter-clockwise) */}
        <div
          aria-hidden="true"
          className="v81-ring-ccw absolute inset-3.5 rounded-full"
          style={{
            border: "1.5px solid rgba(244, 119, 54, 0.18)",
            borderBottomColor: "#F47736",
            borderLeftColor: "rgba(244, 119, 54, 0.7)",
            boxShadow: completed
              ? "0 0 20px rgba(244, 119, 54, 0.42)"
              : "0 0 10px rgba(244, 119, 54, 0.16)",
            animation: "v81-spin-ccw 2.1s linear infinite",
          }}
        />

        {/* Centered bold white numerical percentage + superscript % */}
        <div className="relative z-10 flex items-start justify-center font-display font-bold text-[#F8FAFC] leading-none">
          <span
            ref={percentRef}
            className="text-5xl sm:text-6xl tracking-[-0.04em] tabular-nums"
          >
            0
          </span>
          <span className="text-lg sm:text-xl font-medium text-[#F4F2EA]/80 mt-1 ml-0.5">
            %
          </span>
        </div>
      </div>

      {/* Widely spaced uppercase label + thin teal-to-orange progress line */}
      <div className="mt-8 flex flex-col items-center gap-3 w-48 sm:w-56">
        <p
          ref={labelRef}
          className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-[#94A3B8]"
        >
          INITIALIZING SYSTEM
        </p>
        <div className="w-full h-[2px] rounded-full bg-white/10 overflow-hidden">
          <div
            ref={barRef}
            className="h-full w-full origin-left"
            style={{
              transform: "scaleX(0)",
              background: "linear-gradient(90deg, #00D9FF 0%, #126886 45%, #F47736 100%)",
            }}
          />
        </div>
      </div>
    </div>
  );
}
