"use client";

import { useState, useRef, useEffect } from "react";
import { Terminal as TerminalIcon } from "lucide-react";
import { AnimatedSection } from "~/components/ui/AnimatedSection";
import { SectionHeading } from "~/components/ui/SectionHeading";
import { personalInfo } from "~/data/personal";
import { projects } from "~/data/projects";
import { certificates } from "~/data/certificates";
import { experiences } from "~/data/experience";

interface TerminalLine {
  type: "input" | "output";
  text: string;
}

const COMMANDS = [
  "help",
  "about",
  "skills",
  "projects",
  "experience",
  "certifications",
  "resume",
  "contact",
  "clear",
] as const;

export function TerminalSection() {
  const [history, setHistory] = useState<TerminalLine[]>([
    {
      type: "output",
      text: 'Welcome to Satyam Mishra\'s Portfolio CLI. Type "help" or click a command below.',
    },
  ]);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const executeCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === "clear") {
      setHistory([]);
      return;
    }

    let response = "";
    switch (cmd) {
      case "help":
        response = `Available commands: ${COMMANDS.join(", ")}`;
        break;
      case "about":
        response = `${personalInfo.name} — ${personalInfo.title} (${personalInfo.location})\n${personalInfo.bio}`;
        break;
      case "skills":
        response =
          "Languages: Python, Java, Kotlin, JavaScript, TypeScript, SQL, Bash\n" +
          "Web & Backend: React, Next.js, Node.js, Express, Django, FastAPI\n" +
          "Android & Real-Time: Jetpack Compose, Material 3, WebRTC, WebSockets\n" +
          "Databases & Cloud: PostgreSQL, Neon, MySQL, MongoDB, Firebase, Docker, AWS, Vercel, Render";
        break;
      case "projects":
        response = projects
          .map(
            (p, idx) =>
              `${idx + 1}. ${p.title} (${p.category ?? "Project"})${p.liveUrl ? ` — ${p.liveUrl}` : p.websiteUrl ? ` — ${p.websiteUrl}` : ""}`
          )
          .join("\n");
        break;
      case "experience":
        response = experiences
          .slice(0, 5)
          .map((e) => `• ${e.role} @ ${e.company} (${e.period})`)
          .join("\n");
        break;
      case "certifications":
        response = certificates
          .slice(0, 5)
          .map((c) => `• ${c.title} — ${c.issuer} (${c.date})`)
          .join("\n");
        break;
      case "resume":
        response = `Resume PDF: ${personalInfo.resumeUrl}\nFilename: Satyam_Mishra_Resume.pdf`;
        break;
      case "contact":
        response = `Email: ${personalInfo.email}\nGitHub: https://github.com/Xatyam07\nLinkedIn: https://www.linkedin.com/in/satyam-mishra-786by4/`;
        break;
      default:
        response = `Command not found: "${cmd}". Type "help" to see supported commands.`;
    }

    setHistory((prev) => [
      ...prev,
      { type: "input", text: `$ ${cmd}` },
      { type: "output", text: response },
    ]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeCommand(input);
    setInput("");
  };

  return (
    <AnimatedSection id="terminal">
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          eyebrow="Interactive CLI"
          title="Portfolio Terminal"
          subtitle="Optional safe client-side shell to inspect my engineering profile"
        />

        <div className="ei-card ei-gradient-border rounded-2xl overflow-hidden shadow-2xl">
          <div className="flex items-center justify-between border-b border-[var(--ei-border)] bg-[#0B1120] px-4 py-2.5">
            <div className="flex items-center gap-2 font-mono text-xs text-slate-300">
              <TerminalIcon size={14} className="text-[#00D9FF]" />
              <span>satyam@portfolio:~</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {COMMANDS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => executeCommand(cmd)}
                  className="rounded-md border border-slate-700/80 bg-slate-800/70 px-2 py-0.5 font-mono text-[11px] text-slate-300 hover:border-[#00D9FF]/50 hover:text-[#00D9FF] transition-colors cursor-pointer"
                >
                  {cmd}
                </button>
              ))}
            </div>
          </div>

          <div
            ref={scrollRef}
            className="h-72 overflow-y-auto bg-[#070B14] p-4 font-mono text-xs sm:text-sm space-y-2.5"
          >
            {history.map((item, idx) => (
              <div
                key={idx}
                className={
                  item.type === "input"
                    ? "text-[#00D9FF] font-semibold"
                    : "text-slate-300 whitespace-pre-wrap leading-relaxed"
                }
              >
                {item.text}
              </div>
            ))}
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-[var(--ei-border)] bg-[#0B1120] px-4 py-2.5"
          >
            <span className="font-mono text-xs text-[#10B981]">$</span>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder='Type a command (e.g., "help", "projects", "skills")...'
              aria-label="Portfolio terminal command input"
              className="w-full bg-transparent font-mono text-xs sm:text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none"
            />
          </form>
        </div>
      </div>
    </AnimatedSection>
  );
}
