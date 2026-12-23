"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Download, Command, Sparkles, Briefcase } from "lucide-react";
import { personalInfo } from "~/data/personal";
import { usePortfolioMode } from "~/components/providers/ModeProvider";
import { cn } from "~/lib/cn";

const LINKS = [
  { label: "VenueVerse", href: "#venueverse" },
  { label: "Command Centre", href: "#command-centre" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Credentials", href: "#certificate" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { mode, setMode } = usePortfolioMode();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openPalette = () => {
    window.dispatchEvent(new CustomEvent("open-command-palette"));
  };

  return (
    <header className="fixed inset-x-3 top-3 z-50 mx-auto max-w-7xl">
      <nav
        aria-label="Primary navigation"
        className={cn(
          "rounded-2xl px-4 py-2.5 md:px-5 transition-all duration-300",
          scrolled
            ? "ei-panel shadow-[0_12px_36px_rgba(0,0,0,0.45)]"
            : "bg-[#050811]/75 backdrop-blur-md border border-[var(--ei-border)]"
        )}
      >
        <div className="flex items-center justify-between gap-3">
          <Link
            href="#hero"
            className="flex items-center gap-2.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ei-cyan)] rounded-lg"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--ei-cyan)]/40 bg-[#0b1220] font-mono text-xs font-bold text-[#f8fafc]">
              SM<span className="text-[var(--ei-cyan)]">.</span>
            </span>
            <span className="hidden sm:inline font-display text-sm font-semibold tracking-tight text-[#f8fafc]">
              satyam<span className="text-[var(--ei-cyan)]">.site</span>
            </span>
          </Link>

          {mode === "immersive" && (
            <div className="hidden xl:flex items-center gap-1">
              {LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="px-2.5 py-1.5 text-xs font-medium text-[#94a3b8] hover:text-[#f8fafc] transition-colors rounded-lg"
                >
                  {item.label}
                </a>
              ))}
            </div>
          )}

          <div className="flex items-center gap-2">
            <div
              role="group"
              aria-label="Portfolio viewing mode"
              className="inline-flex items-center rounded-xl border border-[var(--ei-border)] bg-[#050811]/90 p-0.5"
            >
              <button
                type="button"
                onClick={() => setMode("immersive")}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 font-mono text-[11px] transition-all cursor-pointer",
                  mode === "immersive"
                    ? "bg-[var(--ei-cyan)] text-[#050811] font-semibold"
                    : "text-[#94a3b8] hover:text-[#f8fafc]"
                )}
              >
                <Sparkles size={12} />
                <span className="hidden sm:inline">Immersive</span>
              </button>
              <button
                type="button"
                onClick={() => setMode("recruiter")}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 font-mono text-[11px] transition-all cursor-pointer",
                  mode === "recruiter"
                    ? "bg-[var(--ei-cyan)] text-[#050811] font-semibold"
                    : "text-[#94a3b8] hover:text-[#f8fafc]"
                )}
              >
                <Briefcase size={12} />
                <span className="hidden sm:inline">Recruiter</span>
              </button>
            </div>

            <button
              type="button"
              onClick={openPalette}
              aria-label="Open command palette"
              className="hidden sm:inline-flex items-center gap-1 rounded-xl border border-[var(--ei-border)] bg-[#0b1220] px-2.5 py-1.5 font-mono text-[11px] text-[#94a3b8] hover:border-[var(--ei-cyan)]/50 hover:text-[#f8fafc] transition-colors cursor-pointer"
            >
              <Command size={12} />
              <span>K</span>
            </button>

            <a
              href={personalInfo.resumeUrl}
              download="Satyam_Mishra_Resume.pdf"
              className="hidden md:inline-flex items-center gap-1.5 rounded-xl border border-[var(--ei-cyan)]/40 bg-[var(--ei-cyan)]/10 px-3 py-1.5 text-xs font-semibold text-[var(--ei-cyan)] hover:bg-[var(--ei-cyan)] hover:text-[#050811] transition-colors"
            >
              <Download size={13} />
              Resume
            </a>

            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="xl:hidden inline-flex h-8 w-8 items-center justify-center rounded-xl border border-[var(--ei-border)] text-[#94a3b8] hover:text-[#f8fafc] cursor-pointer"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
            >
              {isOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </nav>

      {isOpen && (
        <div className="xl:hidden mt-2 rounded-2xl ei-panel p-4 shadow-2xl">
          <div className="flex flex-col gap-1">
            {mode === "immersive" &&
              LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="px-3.5 py-2.5 rounded-xl text-sm font-medium text-[#94a3b8] hover:text-[#f8fafc] hover:bg-white/5"
                >
                  {item.label}
                </a>
              ))}
            <div className="mt-2 pt-2 border-t border-[var(--ei-border)] flex flex-col gap-2">
              <a
                href={personalInfo.resumeUrl}
                download="Satyam_Mishra_Resume.pdf"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 rounded-xl bg-[var(--ei-cyan)] px-4 py-2.5 text-sm font-semibold text-[#050811]"
              >
                <Download size={15} />
                Download Resume
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
