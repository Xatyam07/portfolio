"use client";

import { useEffect, useRef, useState } from "react";
import { Award, X, Eye } from "lucide-react";
import Image from "next/image";
import { projects } from "~/data/projects";
import { certificates } from "~/data/certificates";
import { experiences } from "~/data/experience";
import { AnimatedCounter } from "~/components/ui/AnimatedCounter";

const DEPARTURE_ROWS = [
  { service: "VENUEVERSE", callingAt: "Live in Production · 200+ registered users (free)" },
  { service: "FOUNDER ROLE", callingAt: "Founder & Lead Developer · Multi-role SaaS" },
  { service: "GUARDIANX", callingAt: "Native Kotlin + Compose + WebRTC + WebSockets" },
  { service: "CYBERTHREAT", callingAt: "Multimodal NLP + OpenCV + FastAPI security" },
  { service: "BEYOND CLASS", callingAt: "300+ DSA · Wipro Java Full Stack · 9 roles" },
];

export function MetroJourney() {
  const containerRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const [certVaultOpen, setCertVaultOpen] = useState(false);
  const [activeCertIdx, setActiveCertIdx] = useState<number | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const maxScroll = el.offsetHeight - window.innerHeight;
      if (maxScroll <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(1, Math.max(0, -rect.top / maxScroll)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!certVaultOpen && activeCertIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (activeCertIdx !== null) setActiveCertIdx(null);
        else setCertVaultOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [certVaultOpen, activeCertIdx]);

  const metrics = [
    { label: "PLATFORM USERS", value: "200+", target: 200, detail: "VenueVerse owners & customers (free)" },
    { label: "DSA PROBLEMS", value: "300+", target: 300, detail: "LeetCode & GeeksforGeeks" },
    { label: "SHIPPED PRODUCTS", value: String(projects.length), target: projects.length, detail: "Live Web, AI/ML & Android" },
    { label: "CERTIFICATIONS", value: String(certificates.length), target: certificates.length, detail: "Wipro, Oracle, HackerRank" },
    { label: "EXPERIENCE ROLES", value: String(experiences.length), target: experiences.length, detail: "Founder, Full Stack & Security" },
    { label: "GRADUATING", value: "2027", target: null, detail: "Built Beyond the Classroom" },
  ];

  // Horizontal translation for desktop (5 stations -> -400vw or -78%)
  const trackShiftPct = progress * 78;
  const trainLeftPct = 6 + progress * 78;

  return (
    <section
      id="journey"
      ref={containerRef}
      className="relative bg-[#0a0a0f] md:h-[360vh]"
    >
      <div className="md:sticky md:top-0 md:h-screen md:overflow-hidden flex flex-col justify-between">
        {/* Top Journey Header Strip */}
        <div className="px-6 pt-20 md:pt-20 md:px-16">
          <div className="flex items-center justify-between font-mono text-[11px] text-[#f5f2ea]/60 pb-3">
            <span>The journey</span>
            <span>Line 3 &middot; Kanpur &rarr; Selected Works</span>
          </div>
          <div className="relative h-px w-full bg-[#f5f2ea]/10">
            <div
              className="absolute left-0 top-0 h-[2px] bg-[#ff5500] transition-[width] duration-75"
              style={{ width: `${Math.max(8, progress * 100)}%` }}
            />
          </div>
        </div>

        {/* Desktop Horizontal Track / Mobile Vertical Stack */}
        <div className="relative flex-1 flex items-center overflow-hidden py-8 md:py-0">
          <div
            className="flex flex-col md:flex-row gap-10 md:gap-16 px-6 md:px-16 transition-transform duration-75 ease-out w-full md:w-max"
            style={{
              transform:
                typeof window !== "undefined" && window.innerWidth >= 768
                  ? `translateX(-${trackShiftPct}%)`
                  : undefined,
            }}
          >
            {/* Station L3-01: About */}
            <article className="w-full md:w-[540px] shrink-0 space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#f5f2ea]/15 bg-[#f5f2ea]/[0.03] px-3 py-1 font-mono text-[11px]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#ff5500]" />
                <span className="text-[#f5f2ea]/55">L3-01</span>
                <span className="text-[#f5f2ea] font-medium">About</span>
              </span>

              <h2 className="font-sans text-4xl sm:text-5xl font-bold tracking-tight text-[#f5f2ea] leading-[1.02]">
                Built beyond the classroom
              </h2>

              <p className="text-sm sm:text-base leading-relaxed text-[#f5f2ea]/70">
                Engineered for the real world. Built with industry-focused
                practices. Founder &amp; Lead Developer of VenueVerse (200+
                registered users), shipping real-world web, AI, and Android
                products to production.
              </p>

              <ul className="space-y-2 font-mono text-xs text-[#f5f2ea]/80">
                <li className="flex items-center gap-2.5">
                  <span className="h-1 w-2.5 bg-[#ff5500]" />
                  Python, Java, Kotlin, JavaScript, TypeScript, SQL
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="h-1 w-2.5 bg-[#ff5500]" />
                  React, Next.js, FastAPI, Node.js, Jetpack Compose
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="h-1 w-2.5 bg-[#ff5500]" />
                  PostgreSQL, MongoDB, Firebase, WebRTC, WebSockets
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="h-1 w-2.5 bg-[#ff5500]" />
                  Docker, AWS, Vercel, Render, Git, GitHub
                </li>
              </ul>
            </article>

            {/* Station L3-02: Experience */}
            <article className="w-full md:w-[540px] shrink-0 space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#f5f2ea]/15 bg-[#f5f2ea]/[0.03] px-3 py-1 font-mono text-[11px]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#ff5500]" />
                <span className="text-[#f5f2ea]/55">L3-02</span>
                <span className="text-[#f5f2ea] font-medium">Experience</span>
              </span>

              <h3 className="font-sans text-3xl sm:text-4xl font-bold tracking-tight text-[#f5f2ea] leading-[1.05]">
                From internships to production ownership
              </h3>

              <div className="space-y-3">
                {experiences.slice(0, 4).map((exp) => (
                  <div
                    key={`${exp.company}-${exp.role}`}
                    className="rounded-xl border border-[#f5f2ea]/10 bg-[#f5f2ea]/[0.02] p-3.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-[#f5f2ea]">
                        {exp.role}{" "}
                        <span className="text-[#ff5500]">@ {exp.company}</span>
                      </p>
                      <span className="font-mono text-[10px] text-[#f5f2ea]/50">
                        {exp.period}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#f5f2ea]/65 line-clamp-2">
                      {exp.achievements[0]}
                    </p>
                  </div>
                ))}
              </div>
            </article>

            {/* Station L3-03: Education & Credentials */}
            <article className="w-full md:w-[520px] shrink-0 space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#f5f2ea]/15 bg-[#f5f2ea]/[0.03] px-3 py-1 font-mono text-[11px]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#ff5500]" />
                <span className="text-[#f5f2ea]/55">L3-03</span>
                <span className="text-[#f5f2ea] font-medium">
                  Education &amp; Vault
                </span>
              </span>

              <h3 className="font-sans text-3xl sm:text-4xl font-bold tracking-tight text-[#f5f2ea] leading-[1.05]">
                Academic foundation &amp; {certificates.length} verified certs
              </h3>

              <div className="space-y-3">
                <div className="rounded-xl border border-[#f5f2ea]/10 bg-[#f5f2ea]/[0.02] p-4">
                  <p className="text-sm font-semibold text-[#f5f2ea]">
                    Pranveer Singh Institute of Technology, Kanpur
                  </p>
                  <p className="text-xs text-[#ff5500] mt-0.5">
                    B.Tech in Computer Science Engineering &middot; GPA: 7.2
                  </p>
                  <p className="font-mono text-[11px] text-[#f5f2ea]/55 mt-1">
                    Oct 2023 &ndash; Present (2027 Grad)
                  </p>
                </div>

                <div className="rounded-xl border border-[#f5f2ea]/10 bg-[#f5f2ea]/[0.02] p-4">
                  <p className="text-sm font-semibold text-[#f5f2ea]">
                    S.R. Education Centre, Kanpur
                  </p>
                  <p className="font-mono text-xs text-[#f5f2ea]/70 mt-1">
                    CISCE Intermediate: 66.7% (2022) &middot; High School: 81.5% (2020)
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setCertVaultOpen(true)}
                  className="inline-flex items-center gap-2 rounded-full border border-[#ff5500]/50 bg-[#ff5500]/10 px-4 py-2 font-mono text-xs text-[#f5f2ea] hover:bg-[#ff5500] hover:text-[#0a0a0f] transition-colors cursor-pointer"
                >
                  <Award size={14} />
                  Inspect All {certificates.length} Certifications (incl. Wipro Java Full Stack)
                </button>
              </div>
            </article>

            {/* Station L3-04: Numbers Bento Grid */}
            <article className="w-full md:w-[580px] shrink-0 space-y-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#f5f2ea]/15 bg-[#f5f2ea]/[0.03] px-3 py-1 font-mono text-[11px]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#ff5500]" />
                <span className="text-[#f5f2ea]/55">L3-04</span>
                <span className="text-[#f5f2ea] font-medium">Numbers</span>
              </span>

              <div className="grid grid-cols-2 sm:grid-cols-3 border border-[#f5f2ea]/10 rounded-xl overflow-hidden bg-[#0a0a0f]/80">
                {metrics.map((m) => (
                  <div
                    key={m.label}
                    className="border border-[#f5f2ea]/[0.07] p-4 sm:p-5"
                  >
                    <p className="font-mono text-[10px] tracking-[0.18em] text-[#f5f2ea]/50 uppercase">
                      {m.label}
                    </p>
                    <p className="mt-2 font-sans text-3xl sm:text-4xl font-bold text-[#f5f2ea]">
                      {m.target !== null ? (
                        <AnimatedCounter
                          target={m.target}
                          suffix={m.value.endsWith("+") ? "+" : ""}
                        />
                      ) : (
                        m.value
                      )}
                    </p>
                    <p className="mt-1.5 text-[11px] text-[#f5f2ea]/55 leading-snug">
                      {m.detail}
                    </p>
                  </div>
                ))}
              </div>
            </article>

            {/* Station L3-05: Departures — Why Me */}
            <article className="w-full md:w-[580px] shrink-0 space-y-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#f5f2ea]/15 bg-[#f5f2ea]/[0.03] px-3 py-1 font-mono text-[11px]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#ff5500]" />
                <span className="text-[#f5f2ea]/55">L3-05</span>
                <span className="text-[#f5f2ea] font-medium">Why me</span>
              </span>

              <div className="rounded-xl border border-[#f5f2ea]/12 bg-[#0f0f15] overflow-hidden">
                <div className="flex items-center gap-2 border-b border-[#f5f2ea]/10 px-4 py-3 font-mono text-[11px] tracking-[0.18em] text-[#f5f2ea]/75 uppercase">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#ff5500]" />
                  DEPARTURES &mdash; WHY ME
                </div>

                <div className="grid grid-cols-12 border-b border-[#f5f2ea]/10 px-4 py-2 font-mono text-[10px] tracking-widest text-[#f5f2ea]/40 uppercase">
                  <span className="col-span-5">SERVICE</span>
                  <span className="col-span-7">CALLING AT</span>
                </div>

                <div className="divide-y divide-[#f5f2ea]/[0.07]">
                  {DEPARTURE_ROWS.map((row) => (
                    <div
                      key={row.service}
                      className="grid grid-cols-12 items-center px-4 py-3 font-mono text-xs"
                    >
                      <span className="col-span-5 font-semibold tracking-wider text-[#f5f2ea] flex items-center gap-1.5">
                        <span className="inline-block rounded bg-[#f5f2ea]/[0.06] px-2 py-0.5 border border-[#f5f2ea]/10">
                          {row.service}
                        </span>
                      </span>
                      <span className="col-span-7 text-[#f5f2ea]/75 text-[11px]">
                        {row.callingAt}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          </div>
        </div>

        {/* City Skyline & Animated Metro Train */}
        <div
          aria-hidden="true"
          className="relative h-24 md:h-28 w-full overflow-hidden pointer-events-none select-none"
        >
          {/* Skyline silhouettes */}
          <div className="absolute inset-x-0 bottom-3 flex items-end justify-between gap-2 px-4 opacity-50">
            {[46, 68, 38, 76, 52, 64, 42, 72, 58, 44, 70, 50, 62, 40, 74, 48].map(
              (h, idx) => (
                <div
                  key={idx}
                  className="w-10 sm:w-14 bg-[#14141c] rounded-t-sm relative"
                  style={{ height: `${h}px` }}
                >
                  <span className="absolute top-2 left-2 h-1 w-1 bg-[#ff5500]/60" />
                  <span className="absolute top-5 right-2 h-1 w-1 bg-[#ff5500]/40" />
                  <span className="absolute bottom-3 left-3 h-1 w-1 bg-[#ff5500]/50" />
                </div>
              )
            )}
          </div>

          {/* Railway Track */}
          <div className="absolute inset-x-0 bottom-2 h-px bg-[#f5f2ea]/20" />
          <div
            className="absolute inset-x-0 bottom-1 h-[3px] opacity-30"
            style={{
              backgroundImage:
                "repeating-linear-gradient(90deg, #f5f2ea 0 2px, transparent 2px 18px)",
            }}
          />

          {/* Metro Train */}
          <div
            className="absolute bottom-2.5 transition-[left] duration-75 ease-out"
            style={{ left: `${trainLeftPct}%` }}
          >
            <div className="relative h-9 w-40 sm:w-52 rounded-t-xl rounded-b-sm border border-[#f5f2ea]/25 bg-[#12121a] shadow-lg">
              <div className="flex gap-2 px-3 pt-1.5">
                {[0, 1, 2, 3, 4].map((w) => (
                  <span
                    key={w}
                    className="h-2.5 flex-1 rounded-sm bg-[#0a0a0f] border border-[#f5f2ea]/15"
                  />
                ))}
              </div>
              <div className="mt-1.5 h-1 w-full bg-[#ff5500]" />
              {/* Headlight */}
              <span className="absolute right-0.5 bottom-2 h-2 w-1.5 rounded-full bg-[#f5f2ea] shadow-[0_0_12px_#ff5500]" />
            </div>
          </div>
        </div>
      </div>

      {/* Certification Vault Modal */}
      {certVaultOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Certification Vault"
          onClick={() => setCertVaultOpen(false)}
        >
          <div
            className="flex max-h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#f5f2ea]/15 bg-[#0f0f16] text-[#f5f2ea]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#f5f2ea]/10 px-6 py-4">
              <div>
                <p className="font-mono text-[11px] text-[#ff5500] uppercase tracking-wider">
                  Verified Credentials
                </p>
                <h3 className="text-xl font-bold">
                  Certification Vault ({certificates.length})
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setCertVaultOpen(false)}
                aria-label="Close certifications"
                className="rounded-lg p-2 text-[#f5f2ea]/60 hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            <div className="grid gap-4 overflow-y-auto p-6 sm:grid-cols-2 lg:grid-cols-3">
              {certificates.map((cert, idx) => (
                <div
                  key={`${cert.title}-${idx}`}
                  className="flex flex-col justify-between rounded-xl border border-[#f5f2ea]/10 bg-[#0a0a0f] overflow-hidden"
                >
                  <div className="relative aspect-[4/3] w-full bg-black">
                    <Image
                      src={cert.image}
                      alt={cert.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="p-4 space-y-2">
                    <h4 className="text-sm font-bold text-[#f5f2ea]">
                      {cert.title}
                    </h4>
                    <p className="font-mono text-xs text-[#ff5500]">
                      {cert.issuer}
                    </p>
                    <p className="font-mono text-[11px] text-[#f5f2ea]/55">
                      {cert.date}
                      {cert.credentialId ? ` · ID: ${cert.credentialId}` : ""}
                    </p>
                    <button
                      type="button"
                      onClick={() => setActiveCertIdx(idx)}
                      className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#f5f2ea]/20 px-3 py-1 font-mono text-[11px] hover:border-[#ff5500] hover:text-[#ff5500] cursor-pointer"
                    >
                      <Eye size={12} />
                      View Fullscreen
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Single Certificate Preview */}
      {activeCertIdx !== null && certificates[activeCertIdx] && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveCertIdx(null)}
        >
          <div
            className="relative max-h-[92vh] max-w-4xl overflow-auto rounded-2xl border border-[#f5f2ea]/20 bg-[#0a0a0f] p-3"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveCertIdx(null)}
              aria-label="Close certificate preview"
              className="sticky top-2 float-right rounded-full bg-black/80 p-2 text-white cursor-pointer"
            >
              <X size={18} />
            </button>
            <Image
              src={certificates[activeCertIdx].image}
              alt={certificates[activeCertIdx].title}
              width={1200}
              height={900}
              className="h-auto w-full rounded-xl object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
