"use client";

import { useEffect, useState } from "react";

export function Preloader() {
  const [percent, setPercent] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let frame = 0;
    const start = performance.now();
    const duration = prefersReduced ? 1 : 850;

    const step = (now: number) => {
      const elapsed = now - start;
      const p = Math.min(100, Math.round((elapsed / duration) * 100));
      setPercent(p);
      if (p < 100) {
        frame = requestAnimationFrame(step);
      } else {
        setTimeout(() => setDone(true), prefersReduced ? 0 : 220);
      }
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, []);

  if (done) return null;

  return (
    <div
      aria-hidden={done}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0a0a0f] transition-opacity duration-500 ${
        percent >= 100 ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <p className="font-mono text-xs tracking-[0.55em] text-[#f5f2ea] uppercase">
        S A T Y A M
      </p>

      <div className="mt-5 h-px w-48 overflow-hidden bg-[#f5f2ea]/15">
        <div
          className="h-full bg-[#ff5500] transition-[width] duration-75"
          style={{ width: `${percent}%` }}
        />
      </div>

      <p className="mt-4 font-mono text-[11px] tracking-[0.2em] text-[#f5f2ea]/55">
        {percent}%
      </p>
    </div>
  );
}
