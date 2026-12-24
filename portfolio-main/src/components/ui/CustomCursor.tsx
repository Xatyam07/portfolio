"use client";

import { useEffect, useRef, useState } from "react";

/**
 * V10 Luminous Point-of-Light Cursor
 * - 7px sharp warm-white core with instant pointer tracking
 * - 24px inner glow & 68px outer atmospheric halo with smooth trailing interpolation
 * - Dynamic color shift: teal (#087F8C) on left, warm white center, amber (#F47535) on right
 * - Zero React re-renders during mouse movement
 */
export function CustomCursor() {
  const coreRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const outerRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const isTouch =
      window.matchMedia("(pointer: coarse)").matches ||
      "ontouchstart" in window;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isTouch || reduced) return;

    const enableTimer = setTimeout(() => {
      setEnabled(true);
      document.documentElement.classList.add("lg:cursor-none");
    }, 0);

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let ix = mx;
    let iy = my;
    let ox = mx;
    let oy = my;
    let hovering = false;
    let clicking = false;
    let overInput = false;
    let raf = 0;

    const updateGlowColor = (nx: number) => {
      // Blend teal (left) -> warm white (center) -> amber orange (right)
      const r = nx < 0.5 ? Math.round(8 + nx * 2 * 236) : 244;
      const g = nx < 0.5 ? Math.round(127 + nx * 2 * 90) : Math.round(217 - (nx - 0.5) * 2 * 100);
      const b = nx < 0.5 ? Math.round(140 + nx * 2 * 65) : Math.round(205 - (nx - 0.5) * 2 * 152);

      if (innerRef.current) {
        innerRef.current.style.background = `radial-gradient(circle, rgba(${r},${g},${b},0.48) 0%, rgba(${r},${g},${b},0.14) 55%, transparent 100%)`;
      }
      if (outerRef.current) {
        outerRef.current.style.background = `radial-gradient(circle, rgba(${r},${g},${b},0.20) 0%, rgba(${r},${g},${b},0.05) 58%, transparent 100%)`;
      }
    };

    let lastTime = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(32, Math.max(4, now - lastTime));
      lastTime = now;
      const alphaInner = 1 - Math.pow(0.0018, dt / 16.67);
      const alphaOuter = 1 - Math.pow(0.012, dt / 16.67);

      ix += (mx - ix) * alphaInner;
      iy += (my - iy) * alphaInner;
      ox += (mx - ox) * alphaOuter;
      oy += (my - oy) * alphaOuter;

      const innerScale = clicking ? 1.35 : hovering ? 1.25 : 1;
      const outerScale = clicking ? 1.3 : hovering ? 1.22 : 1;

      if (innerRef.current) {
        innerRef.current.style.transform = `translate3d(${ix}px, ${iy}px, 0) translate(-50%, -50%) scale(${innerScale})`;
        innerRef.current.style.opacity = overInput ? "0" : hovering ? "1" : "0.85";
      }
      if (outerRef.current) {
        outerRef.current.style.transform = `translate3d(${ox}px, ${oy}px, 0) translate(-50%, -50%) scale(${outerScale})`;
        outerRef.current.style.opacity = overInput ? "0" : hovering ? "0.95" : "0.75";
      }

      if (
        Math.abs(mx - ox) > 0.25 ||
        Math.abs(my - oy) > 0.25 ||
        Math.abs(mx - ix) > 0.25 ||
        Math.abs(my - iy) > 0.25
      ) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    };

    const schedule = () => {
      if (!raf) {
        lastTime = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      const nx = Math.min(1, Math.max(0, mx / Math.max(1, window.innerWidth)));

      const target = e.target as HTMLElement | null;
      overInput = Boolean(target?.closest("input, textarea, select, [contenteditable='true']"));
      hovering = Boolean(target?.closest("a, button, [role='tab'], [role='button']"));

      if (coreRef.current) {
        coreRef.current.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%) scale(${clicking ? 1.25 : hovering ? 1.15 : 1})`;
        coreRef.current.style.opacity = overInput ? "0" : "1";
      }

      updateGlowColor(nx);
      schedule();
    };

    const onDown = () => {
      clicking = true;
      schedule();
      setTimeout(() => {
        clicking = false;
        schedule();
      }, 180);
    };

    const onLeave = () => {
      if (coreRef.current) coreRef.current.style.opacity = "0";
      if (innerRef.current) innerRef.current.style.opacity = "0";
      if (outerRef.current) outerRef.current.style.opacity = "0";
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      clearTimeout(enableTimer);
      document.documentElement.classList.remove("lg:cursor-none");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      document.removeEventListener("mouseleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[95] hidden lg:block"
    >
      {/* Outer diffused atmospheric halo (68px) */}
      <div
        ref={outerRef}
        className="fixed left-0 top-0 h-[68px] w-[68px] rounded-full will-change-transform transition-opacity duration-200"
        style={{
          opacity: 0,
          background:
            "radial-gradient(circle, rgba(244,117,53,0.18) 0%, rgba(8,127,140,0.06) 58%, transparent 100%)",
        }}
      />

      {/* Inner soft illumination (24px) */}
      <div
        ref={innerRef}
        className="fixed left-0 top-0 h-6 w-6 rounded-full will-change-transform transition-opacity duration-150"
        style={{
          opacity: 0,
          background:
            "radial-gradient(circle, rgba(244,117,53,0.45) 0%, rgba(244,117,53,0.12) 55%, transparent 100%)",
        }}
      />

      {/* Sharp warm-white luminous core (7px) */}
      <div
        ref={coreRef}
        className="fixed left-0 top-0 h-[7px] w-[7px] rounded-full bg-[#FFFDF8] will-change-transform transition-opacity duration-150"
        style={{
          opacity: 0,
          boxShadow: "0 0 8px rgba(255, 253, 248, 0.85)",
        }}
      />
    </div>
  );
}
