"use client";

import Image from "next/image";
import { ExternalLink, Github, Users, ShieldCheck, Layers, Database, Cloud, Cpu } from "lucide-react";
import { projects } from "~/data/projects";
import { AnimatedCounter } from "~/components/ui/AnimatedCounter";
import { ArchitectureDiagram } from "~/components/ui/ArchitectureDiagram";

export function VenueVerseFlagship() {
  const venueverse = projects.find((p) => p.id === "venueverse") ?? projects[0];

  const openCaseStudy = () => {
    window.dispatchEvent(
      new CustomEvent("open-project-case-study", { detail: { id: "venueverse" } })
    );
  };

  return (
    <section
      id="venueverse"
      className="relative py-20 md:py-28 px-4 md:px-6 border-t border-[var(--ei-border)]"
    >
      <div className="mx-auto max-w-7xl space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <div className="inline-flex flex-wrap items-center gap-2 mb-4">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Live in Production
              </span>
              <span className="rounded-full border border-[var(--ei-cyan)]/35 bg-[var(--ei-cyan)]/10 px-3 py-1 font-mono text-[11px] text-[var(--ei-cyan)]">
                Real-World Product
              </span>
              <span className="rounded-full border border-[var(--ei-border)] bg-[#0b1220] px-3 py-1 font-mono text-[11px] text-[#94a3b8]">
                Lead &amp; Product Developer
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#f8fafc] leading-[1.1]">
              Beyond Academic Projects.{" "}
              <span className="text-[var(--ei-cyan)]">
                Building Software for Real Users.
              </span>
            </h2>
            <p className="mt-4 text-base text-[#94a3b8] leading-relaxed">
              VenueVerse is a live, AI-powered venue discovery and booking
              platform currently providing free access to{" "}
              <strong className="text-[#f8fafc]">200+ registered users</strong>{" "}
              across venue owners, hotel partners, and event customers.
            </p>
          </div>

          <div className="ei-panel rounded-2xl p-5 sm:p-6 shrink-0 border-[var(--ei-cyan)]/30">
            <div className="flex items-center gap-2 font-mono text-xs text-emerald-400">
              <Users size={15} />
              <span>REGISTERED PLATFORM USERS</span>
            </div>
            <p className="mt-2 font-display text-4xl sm:text-5xl font-bold text-[#f8fafc]">
              <AnimatedCounter target={200} suffix="+" />
            </p>
            <p className="mt-1 text-xs text-[#94a3b8]">
              Venue &amp; hotel owners and customers (free access)
            </p>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 ei-panel rounded-2xl overflow-hidden flex flex-col justify-between">
            <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--ei-border)] bg-[#050811]">
              <Image
                src={venueverse.image}
                alt="VenueVerse live production platform"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover object-top"
              />
            </div>
            <div className="p-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-display text-lg font-bold text-[#f8fafc]">
                  VenueVerse &mdash; Multi-Role Cloud Marketplace
                </p>
                <p className="font-mono text-xs text-[#94a3b8]">
                  Next.js &middot; FastAPI &middot; PostgreSQL &middot; Firebase Auth &middot; Cloudinary
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {venueverse.liveUrl && (
                  <a
                    href={venueverse.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--ei-cyan)] px-4 py-2 text-xs font-semibold text-[#050811] hover:opacity-90"
                  >
                    <ExternalLink size={13} />
                    Visit venueverse.sbs
                  </a>
                )}
                {venueverse.githubUrl && (
                  <a
                    href={venueverse.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--ei-border)] bg-[#050811] px-3.5 py-2 text-xs font-medium text-[#f8fafc] hover:border-[var(--ei-cyan)]/40"
                  >
                    <Github size={13} />
                    GitHub
                  </a>
                )}
                <button
                  type="button"
                  onClick={openCaseStudy}
                  className="rounded-xl border border-[var(--ei-cyan)]/40 bg-[var(--ei-cyan)]/10 px-3.5 py-2 font-mono text-xs text-[var(--ei-cyan)] hover:bg-[var(--ei-cyan)]/20 cursor-pointer"
                >
                  Full Case Study
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {[
              {
                icon: Layers,
                title: "Multi-Role Dashboards",
                desc: "Dedicated workflows for Customers (discovery & booking inquiries), Venue Owners (listings & availability), and Admins.",
              },
              {
                icon: Cpu,
                title: "AI-Powered Venue Discovery",
                desc: "Intelligent recommendation features helping event planners filter, compare amenities, and match venues faster.",
              },
              {
                icon: ShieldCheck,
                title: "Authentication & Authorization",
                desc: "Firebase Auth + JWT role-based access control protecting owner, customer, and administrative API routes.",
              },
              {
                icon: Database,
                title: "PostgreSQL & Cloud Infra",
                desc: "Relational PostgreSQL schema, Cloudinary media CDN, Vercel frontend, and Render backend deployment.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="ei-panel ei-panel-hover rounded-2xl p-4 flex gap-3.5 items-start">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--ei-cyan)]/10 text-[var(--ei-cyan)]">
                    <Icon size={17} />
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-semibold text-[#f8fafc]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#94a3b8]">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {venueverse.caseStudy?.architecture && (
          <div className="ei-panel rounded-2xl p-5">
            <div className="mb-3 flex items-center gap-2 font-mono text-xs text-[#94a3b8]">
              <Cloud size={14} className="text-[var(--ei-cyan)]" />
              <span>VENUEVERSE PRODUCTION SYSTEM ARCHITECTURE</span>
            </div>
            <ArchitectureDiagram nodes={venueverse.caseStudy.architecture} />
          </div>
        )}
      </div>
    </section>
  );
}

