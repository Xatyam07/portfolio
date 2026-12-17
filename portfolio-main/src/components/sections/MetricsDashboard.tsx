import { Code2, Layers, Award, Briefcase, GraduationCap } from "lucide-react";
import { projects } from "~/data/projects";
import { certificates } from "~/data/certificates";
import { experiences } from "~/data/experience";

export function MetricsDashboard() {
  const metrics = [
    {
      label: "DSA Problems Solved",
      value: "300+",
      detail: "LeetCode & GeeksforGeeks",
      icon: Code2,
      accent: "text-[#00D9FF]",
    },
    {
      label: "Featured Projects",
      value: String(projects.length),
      detail: "Full Stack, AI/ML & Android",
      icon: Layers,
      accent: "text-[#8B5CF6]",
    },
    {
      label: "Certifications",
      value: String(certificates.length),
      detail: "Wipro, Oracle, HackerRank & more",
      icon: Award,
      accent: "text-[#10B981]",
    },
    {
      label: "Internships & Roles",
      value: String(experiences.length),
      detail: "Full Stack, Security & Data",
      icon: Briefcase,
      accent: "text-[#00D9FF]",
    },
    {
      label: "Expected Graduation",
      value: "2027",
      detail: "B.Tech CSE · PSIT Kanpur",
      icon: GraduationCap,
      accent: "text-[#8B5CF6]",
    },
  ];

  return (
    <section aria-label="Engineering Metrics" className="px-4 md:px-6 -mt-4 pb-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {metrics.map((m) => {
            const Icon = m.icon;
            return (
              <div
                key={m.label}
                className="ei-card ei-card-hover rounded-2xl p-4 sm:p-5 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--ei-text-secondary)]">
                    {m.label}
                  </span>
                  <Icon size={16} className={m.accent} />
                </div>
                <div className="mt-3">
                  <p className="font-display text-2xl sm:text-3xl font-bold text-[var(--ei-text-primary)]">
                    {m.value}
                  </p>
                  <p className="mt-1 text-xs text-[var(--ei-text-secondary)]">
                    {m.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
