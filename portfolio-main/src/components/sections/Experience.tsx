"use client";

import { experiences } from "~/data/experience";
import { AnimatedSection } from "~/components/ui/AnimatedSection";
import { SectionHeading } from "~/components/ui/SectionHeading";

export function Experience() {
  return (
    <AnimatedSection id="experience">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Career Timeline"
          title="Engineering Experience"
          subtitle="Full-stack engineering, backend systems, security auditing, and team collaboration"
        />

        <div className="relative space-y-6">
          {/* Vertical Timeline Line */}
          <div
            className="absolute left-[15px] top-3 bottom-3 w-px bg-gradient-to-b from-[#00D9FF] via-[#8B5CF6] to-transparent"
            aria-hidden="true"
          />

          {experiences.map((exp, index) => (
            <div key={`${exp.company}-${index}`} className="relative pl-12">
              {/* Organization Initial Node */}
              <div className="absolute left-0 top-5 flex h-8 w-8 items-center justify-center rounded-xl border border-[var(--ei-accent-primary)]/60 bg-[var(--ei-bg-secondary)] font-mono text-xs font-bold text-[var(--ei-accent-primary)] shadow-[0_0_16px_rgba(0,217,255,0.2)]">
                {exp.company.slice(0, 2).toUpperCase()}
              </div>

              <div className="ei-card ei-card-hover rounded-2xl p-5 sm:p-6">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--ei-text-primary)]">
                      {exp.role}
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-sm">
                      <span className="font-semibold text-[var(--ei-accent-primary)]">
                        {exp.company}
                      </span>
                      <span className="text-[var(--ei-text-secondary)]">&bull;</span>
                      <span className="text-xs text-[var(--ei-text-secondary)]">
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <span className="inline-flex w-fit rounded-lg border border-[var(--ei-border)] bg-[var(--ei-bg-primary)]/60 px-3 py-1 font-mono text-xs text-[var(--ei-text-secondary)]">
                    {exp.period}
                  </span>
                </div>

                <ul className="mt-4 space-y-2">
                  {exp.achievements.map((item, i) => (
                    <li
                      key={i}
                      className="flex gap-2.5 text-sm leading-relaxed text-[var(--ei-text-secondary)]"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--ei-accent-primary)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-[var(--ei-border)] bg-[var(--ei-bg-primary)]/60 px-2.5 py-1 font-mono text-[11px] text-[var(--ei-text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
