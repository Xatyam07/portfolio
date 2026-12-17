"use client";
/* eslint-disable @next/next/no-img-element */

import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { skillCategories } from "~/data/skills";
import { AnimatedSection } from "~/components/ui/AnimatedSection";
import { SectionHeading } from "~/components/ui/SectionHeading";

export function TechStack() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = useMemo(
    () => ["All", ...skillCategories.map((c) => c.category)],
    []
  );

  const filteredCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    return skillCategories
      .filter(
        (cat) => selectedCategory === "All" || cat.category === selectedCategory
      )
      .map((cat) => ({
        ...cat,
        skills: cat.skills.filter(
          (s) =>
            !q ||
            s.name.toLowerCase().includes(q) ||
            s.usedIn?.some((p) => p.toLowerCase().includes(q))
        ),
      }))
      .filter((cat) => cat.skills.length > 0);
  }, [query, selectedCategory]);

  return (
    <AnimatedSection id="skills">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Engineering Stack"
          title="Technology Matrix"
          subtitle="Structured across languages, frameworks, Android, AI/ML, real-time systems, and cloud infrastructure"
        />

        {/* Search & Category Filter */}
        <div className="mb-8 flex flex-col gap-4">
          <div className="relative mx-auto w-full max-w-md">
            <Search
              size={16}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--ei-text-secondary)]"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search technology or project (e.g. FastAPI, GuardianX)..."
              aria-label="Search technologies"
              className="w-full rounded-xl border border-[var(--ei-border)] bg-[var(--ei-bg-elevated)] py-2.5 pl-10 pr-4 text-sm text-[var(--ei-text-primary)] placeholder:text-[var(--ei-text-secondary)] focus:border-[var(--ei-accent-primary)] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap justify-center gap-1.5">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-lg px-3 py-1.5 font-mono text-[11px] transition-colors cursor-pointer ${
                    active
                      ? "bg-[var(--ei-accent-primary)] text-[#070B14] font-semibold"
                      : "border border-[var(--ei-border)] bg-[var(--ei-bg-elevated)] text-[var(--ei-text-secondary)] hover:border-[var(--ei-border-hover)] hover:text-[var(--ei-text-primary)]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Bento Grid */}
        {filteredCategories.length === 0 ? (
          <p className="text-center font-mono text-sm text-[var(--ei-text-secondary)]">
            No matching technologies found.
          </p>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredCategories.map((category) => (
              <div
                key={category.category}
                className="ei-card ei-card-hover rounded-2xl p-5"
              >
                <div className="mb-4 flex items-center justify-between border-b border-[var(--ei-border)] pb-3">
                  <h3 className="font-display text-sm font-semibold text-[var(--ei-text-primary)]">
                    {category.category}
                  </h3>
                  <span className="font-mono text-[11px] text-[var(--ei-accent-primary)]">
                    {category.skills.length}
                  </span>
                </div>

                <div className="space-y-2.5">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex items-center justify-between gap-2 rounded-xl border border-[var(--ei-border)] bg-[var(--ei-bg-primary)]/45 px-3 py-2"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <img
                          src={skill.icon}
                          alt=""
                          width={18}
                          height={18}
                          loading="lazy"
                          className="shrink-0"
                        />
                        <span className="text-xs font-medium text-[var(--ei-text-primary)] truncate">
                          {skill.name}
                        </span>
                      </div>

                      {skill.usedIn && skill.usedIn.length > 0 && (
                        <span className="font-mono text-[10px] text-[var(--ei-text-secondary)] truncate max-w-[140px]">
                          {skill.usedIn.slice(0, 2).join(" · ")}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AnimatedSection>
  );
}
