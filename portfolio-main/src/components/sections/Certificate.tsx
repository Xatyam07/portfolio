"use client";

import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { certificates } from "~/data/certificates";
import { AnimatedSection } from "~/components/ui/AnimatedSection";
import { SectionHeading } from "~/components/ui/SectionHeading";
import { CertificateCard } from "~/components/ui/CertificateCard";

const CERT_CATEGORIES = [
  "All",
  "Full Stack & Web",
  "AI & Data",
  "Cybersecurity",
  "Programming",
] as const;

export function Certificate() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return certificates.filter((c) => {
      const matchesCat =
        selectedCategory === "All" || c.category === selectedCategory;
      const matchesQuery =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.issuer.toLowerCase().includes(q) ||
        (c.credentialId?.toLowerCase().includes(q) ?? false);
      return matchesCat && matchesQuery;
    });
  }, [query, selectedCategory]);

  return (
    <AnimatedSection id="certificate">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Verified Credentials"
          title="Certification Vault"
          subtitle="Industry-recognized certifications in Full Stack Engineering, AI/ML, Cybersecurity, and Programming"
        />

        {/* Search & Filter */}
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
              placeholder="Search certifications by title, issuer, or ID..."
              aria-label="Search certifications"
              className="w-full rounded-xl border border-[var(--ei-border)] bg-[var(--ei-bg-elevated)] py-2.5 pl-10 pr-4 text-sm text-[var(--ei-text-primary)] placeholder:text-[var(--ei-text-secondary)] focus:border-[var(--ei-accent-primary)] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {CERT_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-xl px-3.5 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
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

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((certificate) => (
            <CertificateCard
              key={`${certificate.title}-${certificate.issuer}`}
              certificate={certificate}
            />
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
