"use client";

import Link from "next/link";
import { personalInfo } from "~/data/personal";

export function Navbar() {
  return (
    <nav
      aria-label="Primary navigation"
      className="fixed inset-x-0 top-0 z-40 flex items-center justify-between px-6 py-5 md:px-16 bg-gradient-to-b from-[#0a0a0f]/80 via-[#0a0a0f]/40 to-transparent backdrop-blur-[2px]"
    >
      <Link
        href="#cover"
        className="font-mono text-sm font-bold tracking-wider text-[var(--ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded"
      >
        SM<span className="text-[var(--accent)]">.</span>
      </Link>

      <div className="flex items-center gap-6 md:gap-8">
        <Link
          href="#journey"
          className="hidden sm:inline font-mono text-[11px] tracking-[0.22em] uppercase text-[var(--ink)]/75 hover:text-[var(--ink)] transition-colors"
        >
          JOURNEY
        </Link>
        <Link
          href="#works"
          className="font-mono text-[11px] tracking-[0.22em] uppercase text-[var(--ink)]/75 hover:text-[var(--ink)] transition-colors"
        >
          WORKS
        </Link>
        <a
          href={personalInfo.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:inline font-mono text-[11px] tracking-[0.22em] uppercase text-[var(--ink)]/75 hover:text-[var(--accent)] transition-colors"
        >
          RÉSUMÉ
        </a>
        <Link
          href="#contact"
          className="font-mono text-[11px] tracking-[0.22em] uppercase text-[var(--ink)]/75 hover:text-[var(--ink)] transition-colors"
        >
          CONTACT
        </Link>
      </div>
    </nav>
  );
}
