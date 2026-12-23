"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Download, Briefcase, Sparkles } from "lucide-react";
import { personalInfo } from "~/data/personal";
import { usePortfolioMode } from "~/components/providers/ModeProvider";
import { cn } from "~/lib/cn";

const LINKS = [
  { label: "WORKS", href: "#works" },
  { label: "JOURNEY", href: "#journey" },
  { label: "CREDENTIALS", href: "#certificate" },
  { label: "CONTACT", href: "#contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { mode, setMode } = usePortfolioMode();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-[#0a0a0f]/85 backdrop-blur-md border-b border-[#f5f2ea]/10"
          : "bg-transparent"
      )}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto max-w-7xl px-5 md:px-10 py-4 flex items-center justify-between gap-4"
      >
        <Link
          href="#hero"
          className="font-mono text-sm font-bold tracking-[0.14em] text-[#f5f2ea] hover:opacity-85 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f59e0b] rounded"
        >
          SM<span className="text-[#f59e0b]">.</span>
        </Link>

        <div className="flex items-center gap-5 md:gap-7">
          {mode === "immersive" && (
            <div className="hidden md:flex items-center gap-6">
              {LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="font-mono text-[11px] tracking-[0.18em] text-[#f5f2ea]/65 hover:text-[#f5f2ea] transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>
          )}

          <div
            role="group"
            aria-label="Portfolio viewing mode"
            className="inline-flex items-center rounded-full border border-[#f5f2ea]/15 bg-[#111118]/90 p-0.5"
          >
            <button
              type="button"
              onClick={() => setMode("immersive")}
              className={cn(
                "inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[10px] tracking-wider uppercase transition-all cursor-pointer",
                mode === "immersive"
                  ? "bg-[#f5f2ea] text-[#0a0a0f] font-semibold"
                  : "text-[#f5f2ea]/60 hover:text-[#f5f2ea]"
              )}
            >
              <Sparkles size={11} />
              <span className="hidden sm:inline">Editorial</span>
            </button>
            <button
              type="button"
              onClick={() => setMode("recruiter")}
              className={cn(
                "inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[10px] tracking-wider uppercase transition-all cursor-pointer",
                mode === "recruiter"
                  ? "bg-[#f59e0b] text-[#0a0a0f] font-semibold"
                  : "text-[#f5f2ea]/60 hover:text-[#f5f2ea]"
              )}
            >
              <Briefcase size={11} />
              <span className="hidden sm:inline">Recruiter</span>
            </button>
          </div>

          <a
            href={personalInfo.resumeUrl}
            download="Satyam_Mishra_Resume.pdf"
            className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.14em] uppercase text-[#f59e0b] hover:text-[#fb923c] transition-colors"
          >
            <Download size={12} />
            Resume
          </a>

          {mode === "immersive" && (
            <button
              type="button"
              onClick={() => setIsOpen((v) => !v)}
              aria-label="Toggle mobile menu"
              className="md:hidden inline-flex items-center justify-center rounded-lg border border-[#f5f2ea]/15 p-2 text-[#f5f2ea]"
            >
              {isOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          )}
        </div>
      </nav>

      {isOpen && mode === "immersive" && (
        <div className="md:hidden border-t border-[#f5f2ea]/10 bg-[#0a0a0f]/95 backdrop-blur-md px-5 py-4 space-y-3">
          {LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="block font-mono text-xs tracking-[0.18em] text-[#f5f2ea]/75 hover:text-[#f5f2ea] py-1"
            >
              {item.label}
            </a>
          ))}
          <a
            href={personalInfo.resumeUrl}
            download="Satyam_Mishra_Resume.pdf"
            onClick={() => setIsOpen(false)}
            className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.14em] uppercase text-[#f59e0b] pt-2"
          >
            <Download size={13} />
            Download Resume (PDF)
          </a>
        </div>
      )}
    </header>
  );
}
