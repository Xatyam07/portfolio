"use client";

import { skillCategories } from "~/data/skills";

export function TechEcosystem() {
  return (
    <section
      id="skills"
      className="border-t border-[#24242B] bg-[#0B0B0F] py-20 md:py-28 px-5 md:px-10"
    >
      <div className="mx-auto max-w-7xl space-y-12">
        <div>
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#FF7138]">
            Technology Ecosystem
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#F4F2EA]">
            Verified Tools &amp; Stack
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillCategories.map((group) => (
            <div
              key={group.category}
              className="rounded-xl border border-[#24242B] bg-[#111116] p-5 space-y-3"
            >
              <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-[#FF7138]">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className="rounded-full border border-[#24242B] bg-[#0B0B0F] px-3 py-1 font-mono text-[11px] text-[#F4F2EA]/85"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
