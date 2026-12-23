"use client";

import { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string>("");

  useEffect(() => {
    const isTouch =
      window.matchMedia("(pointer: coarse)").matches ||
      "ontouchstart" in window;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isTouch || reduced) return;

    const enableTimer = setTimeout(() => setEnabled(true), 0);
    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let raf = 0;

    const tick = () => {
      rx += (mx - rx) * 0.22;
      ry += (my - ry) * 0.22;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      }
      if (Math.abs(mx - rx) > 0.35 || Math.abs(my - ry) > 0.35) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    };

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      }
      const target = e.target as HTMLElement | null;
      const cursorAttr = target?.closest("[data-cursor]")?.getAttribute("data-cursor");
      const nextLabel = cursorAttr || (target?.closest("a, button") ? "OPEN" : "");
      setLabel((prev) => (prev === nextLabel ? prev : nextLabel));
      if (!raf) raf = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      clearTimeout(enableTimer);
      window.removeEventListener("mousemove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90] hidden lg:block">
      <div
        ref={dotRef}
        className="fixed -left-1 -top-1 h-2 w-2 rounded-full bg-[#FF7138] will-change-transform"
      />
      <div
        ref={ringRef}
        className={`fixed -translate-x-1/2 -translate-y-1/2 rounded-full border transition-[width,height,border-color,background-color] duration-200 flex items-center justify-center will-change-transform ${
          label
            ? "h-14 w-14 border-[#FF7138]/80 bg-[#FF7138]/12"
            : "h-8 w-8 border-[#F4F2EA]/35"
        }`}
      >
        {label && (
          <span className="font-mono text-[9px] font-semibold tracking-[0.14em] text-[#F4F2EA]">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
