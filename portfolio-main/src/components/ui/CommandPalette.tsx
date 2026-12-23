"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import {
  Search,
  Home,
  FolderGit2,
  Shield,
  Building2,
  Award,
  Download,
  Github,
  Linkedin,
  Sun,
  Moon,
  Mail,
  X,
} from "lucide-react";
import { usePortfolioMode } from "~/components/providers/ModeProvider";
import { personalInfo } from "~/data/personal";

interface CommandItem {
  id: string;
  label: string;
  hint: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  action: () => void;
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const { mode, toggleMode } = usePortfolioMode();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => {
          const next = !prev;
          if (next) {
            setQuery("");
            setSelectedIndex(0);
          }
          return next;
        });
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    const onCustomOpen = () => {
      setQuery("");
      setSelectedIndex(0);
      setOpen(true);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onCustomOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const scrollTo = (id: string) => {
    setOpen(false);
    const el = document.querySelector(id);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  const openCaseStudy = (projectId: string) => {
    setOpen(false);
    document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => {
      window.dispatchEvent(
        new CustomEvent("open-project-case-study", { detail: { id: projectId } })
      );
    }, 250);
  };

  const commands: CommandItem[] = useMemo(
    () => [
      {
        id: "home",
        label: "Navigate to Home",
        hint: "#hero",
        icon: Home,
        action: () => scrollTo("#hero"),
      },
      {
        id: "projects",
        label: "View Projects",
        hint: "#projects",
        icon: FolderGit2,
        action: () => scrollTo("#projects"),
      },
      {
        id: "guardianx",
        label: "Explore GuardianX",
        hint: "Case Study & Architecture",
        icon: Shield,
        action: () => openCaseStudy("guardianx"),
      },
      {
        id: "venueverse",
        label: "Explore VenueVerse",
        hint: "Case Study & Architecture",
        icon: Building2,
        action: () => openCaseStudy("venueverse"),
      },
      {
        id: "certifications",
        label: "View Certifications",
        hint: "#certificate",
        icon: Award,
        action: () => scrollTo("#certificate"),
      },
      {
        id: "resume",
        label: "Download Resume",
        hint: "Satyam_Mishra_Resume.pdf",
        icon: Download,
        action: () => {
          setOpen(false);
          const link = document.createElement("a");
          link.href = personalInfo.resumeUrl;
          link.download = "Satyam_Mishra_Resume.pdf";
          link.click();
        },
      },
      {
        id: "github",
        label: "Open GitHub",
        hint: "github.com/Xatyam07",
        icon: Github,
        action: () => {
          setOpen(false);
          window.open("https://github.com/Xatyam07", "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "linkedin",
        label: "Open LinkedIn",
        hint: "linkedin.com/in/satyam-mishra-786by4",
        icon: Linkedin,
        action: () => {
          setOpen(false);
          window.open(
            "https://www.linkedin.com/in/satyam-mishra-786by4/",
            "_blank",
            "noopener,noreferrer"
          );
        },
      },
      {
        id: "mode",
        label: "Switch Portfolio Mode",
        hint: `Switch to ${mode === "immersive" ? "Recruiter" : "Immersive"} mode`,
        icon: mode === "immersive" ? Sun : Moon,
        action: () => {
          toggleMode();
          setOpen(false);
        },
      },
      {
        id: "contact",
        label: "Contact Me",
        hint: "#contact",
        icon: Mail,
        action: () => scrollTo("#contact"),
      },
    ],
    [mode, toggleMode]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q)
    );
  }, [commands, query]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % Math.max(filtered.length, 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) =>
        prev - 1 < 0 ? Math.max(filtered.length - 1, 0) : prev - 1
      );
    } else if (e.key === "Enter" && filtered[selectedIndex]) {
      e.preventDefault();
      filtered[selectedIndex].action();
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 pt-20 px-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Developer Command Palette"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-[var(--ei-border)] bg-[#0B1120] text-slate-100 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div className="flex items-center gap-3 border-b border-slate-800 px-4 py-3">
          <Search size={16} className="text-[#00D9FF] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Type a command or search..."
            aria-label="Command palette search"
            className="w-full bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close command palette"
            className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="py-6 text-center font-mono text-xs text-slate-500">
              No matching commands.
            </p>
          ) : (
            filtered.map((cmd, idx) => {
              const Icon = cmd.icon;
              const active = idx === selectedIndex;
              return (
                <button
                  key={cmd.id}
                  type="button"
                  onClick={cmd.action}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                    active
                      ? "bg-[#00D9FF]/15 text-white"
                      : "text-slate-300 hover:bg-white/5"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon
                      size={15}
                      className={active ? "text-[#00D9FF]" : "text-slate-400"}
                    />
                    <span className="text-sm font-medium">{cmd.label}</span>
                  </div>
                  <span className="font-mono text-[11px] text-slate-500">
                    {cmd.hint}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-slate-800 bg-[#070B14] px-4 py-2 font-mono text-[11px] text-slate-500">
          <span>↑↓ Navigate &middot; ↵ Select</span>
          <span>Esc Close</span>
        </div>
      </div>
    </div>
  );
}
