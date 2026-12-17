"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Download, Sun, Moon, Command } from "lucide-react";
import { navItems } from "~/data/navigation";
import { personalInfo } from "~/data/personal";
import { useActiveSection } from "~/hooks/useActiveSection";
import { useTheme } from "~/components/providers/ThemeProvider";
import { cn } from "~/lib/cn";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const sectionIds = navItems.map((item) => item.href.replace("#", ""));
  const activeSection = useActiveSection(sectionIds);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openCommandPalette = () => {
    window.dispatchEvent(new CustomEvent("open-command-palette"));
  };

  return (
    <header className="fixed inset-x-3 top-4 z-50 mx-auto max-w-6xl">
      <nav
        aria-label="Primary navigation"
        className={cn(
          "rounded-2xl px-4 py-2.5 md:px-5 transition-all duration-300",
          scrolled
            ? "ei-glass shadow-[0_8px_32px_rgba(0,0,0,0.28)]"
            : "bg-[var(--ei-bg-elevated)]/80 backdrop-blur-md border border-[var(--ei-border)]"
        )}
      >
        <div className="flex items-center justify-between gap-2">
          {/* Custom SM Developer Monogram */}
          <Link
            href={isHome ? "#hero" : "/"}
            aria-label="Satyam Mishra Home"
            className="flex items-center gap-2.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ei-accent-primary)] rounded-lg p-1"
          >
            <svg
              width="32"
              height="32"
              viewBox="0 0 36 36"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="shrink-0 transition-transform duration-300 group-hover:scale-105"
            >
              <rect
                x="1"
                y="1"
                width="34"
                height="34"
                rx="9"
                fill="var(--ei-bg-secondary)"
                stroke="var(--ei-accent-primary)"
                strokeOpacity="0.45"
                strokeWidth="1.5"
              />
              <path
                d="M14 12.5C14 11.12 12.88 10 11.5 10H9.5C8.12 10 7 11.12 7 12.5C7 13.88 8.12 15 9.5 15H11.5C12.88 15 14 16.12 14 17.5C14 18.88 12.88 20 11.5 20H7M17.5 20V10L21.5 16L25.5 10V20"
                stroke="var(--ei-text-primary)"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="28.5" cy="19.5" r="1.5" fill="var(--ei-accent-primary)" />
            </svg>
            <span className="hidden sm:inline font-display text-sm font-semibold tracking-tight text-[var(--ei-text-primary)]">
              satyam<span className="text-[var(--ei-accent-primary)]">.site</span>
            </span>
          </Link>

          {/* Desktop navigation links */}
          <div className="hidden lg:flex items-center gap-0.5">
            {navItems.map((item) => {
              const isActive = isHome
                ? activeSection === item.href.replace("#", "")
                : false;
              return (
                <Link
                  key={item.href}
                  href={isHome ? item.href : `/${item.href}`}
                  className={cn(
                    "relative px-3 py-1.5 text-xs font-medium rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ei-accent-primary)]",
                    isActive
                      ? "text-[var(--ei-text-primary)]"
                      : "text-[var(--ei-text-secondary)] hover:text-[var(--ei-text-primary)]"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-xl bg-[var(--ei-accent-primary)]/12 border border-[var(--ei-accent-primary)]/35"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Right utility actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={openCommandPalette}
              aria-label="Open command palette"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-[var(--ei-border)] bg-[var(--ei-bg-secondary)]/70 px-2.5 py-1.5 font-mono text-[11px] text-[var(--ei-text-secondary)] hover:border-[var(--ei-border-hover)] hover:text-[var(--ei-text-primary)] transition-colors cursor-pointer"
            >
              <Command size={12} />
              <span>K</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-[var(--ei-border)] bg-[var(--ei-bg-secondary)]/70 text-[var(--ei-text-secondary)] hover:border-[var(--ei-border-hover)] hover:text-[var(--ei-accent-primary)] transition-colors cursor-pointer"
            >
              {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
            </button>

            <a
              href={personalInfo.resumeUrl}
              download="Satyam_Mishra_Resume.pdf"
              className="hidden md:inline-flex items-center gap-1.5 rounded-xl bg-[var(--ei-accent-primary)] px-3.5 py-1.5 text-xs font-semibold text-[#070B14] transition-all hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ei-accent-primary)]"
            >
              <Download size={13} />
              Resume
            </a>

            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden inline-flex h-8 w-8 items-center justify-center rounded-xl border border-[var(--ei-border)] text-[var(--ei-text-secondary)] hover:text-[var(--ei-text-primary)] cursor-pointer"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
            >
              {isOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden mt-2 rounded-2xl ei-glass p-4 shadow-2xl"
          >
            <div className="flex flex-col gap-1">
              {navItems.map((item) => {
                const isActive = isHome
                  ? activeSection === item.href.replace("#", "")
                  : false;
                return (
                  <Link
                    key={item.href}
                    href={isHome ? item.href : `/${item.href}`}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "px-4 py-2.5 rounded-xl text-sm font-medium transition-colors",
                      isActive
                        ? "bg-[var(--ei-accent-primary)]/15 text-[var(--ei-accent-primary)]"
                        : "text-[var(--ei-text-secondary)] hover:text-[var(--ei-text-primary)] hover:bg-white/5"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <div className="mt-2 pt-2 border-t border-[var(--ei-border)] flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    openCommandPalette();
                  }}
                  className="flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-mono text-[var(--ei-text-secondary)] hover:text-[var(--ei-text-primary)] hover:bg-white/5 cursor-pointer"
                >
                  <span>Command Palette</span>
                  <span className="text-xs opacity-70">Ctrl+K</span>
                </button>
                <a
                  href={personalInfo.resumeUrl}
                  download="Satyam_Mishra_Resume.pdf"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--ei-accent-primary)] text-[#070B14] text-sm font-semibold"
                >
                  <Download size={15} />
                  Download Resume
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
