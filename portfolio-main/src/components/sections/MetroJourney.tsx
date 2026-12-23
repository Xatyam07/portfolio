"use client";

import { useState, useEffect, useRef } from "react";
import { ArrowDownRight } from "lucide-react";
import { AnimatedCounter } from "~/components/ui/AnimatedCounter";
import { certificates } from "~/data/certificates";
import { projects } from "~/data/projects";

const STATIONS = [
  { id: "01", code: "L1-01", name: "About Me" },
  { id: "02", code: "L1-02", name: "What I Build" },
  { id: "03", code: "L1-03", name: "In Numbers" },
  { id: "04", code: "L1-04", name: "Departure Board" },
  { id: "05", code: "L1-05", name: "Selected Works" },
] as const;

const CAPABILITIES = [
  {
    num: "01",
    title: "Full-Stack Applications",
    desc: "End-to-end web platforms built with Next.js, React, TypeScript, FastAPI, Node.js, and PostgreSQL.",
  },
  {
    num: "02",
    title: "AI-Powered Platforms",
    desc: "Practical intelligent workflows combining NLP models, multimodal threat analysis, and recommendation engines.",
  },
  {
    num: "03",
    title: "Secure Systems",
    desc: "Authentication, JWT & Firebase session hardening, role-based access control, and input sanitization.",
  },
  {
    num: "04",
    title: "Real-Time Applications",
    desc: "Low-latency WebSockets, WebRTC peer signaling, and live device telemetry synchronization.",
  },
  {
    num: "05",
    title: "Cloud & Deployment",
    desc: "Production CI/CD workflows across Vercel, Render, Cloudinary, Neon PostgreSQL, and Docker.",
  },
  {
    num: "06",
    title: "Mobile Applications",
    desc: "Native Android applications engineered with Kotlin, Jetpack Compose, Material 3, and background services.",
  },
];

const DEPARTURE_ROWS = [
  { code: "FULL-STACK ENGINEERING", detail: "End-to-end development", status: "ACTIVE" },
  { code: "PRODUCTION EXPERIENCE", detail: "Real-world deployed applications", status: "LIVE" },
  { code: "SECURITY FIRST", detail: "Responsible engineering practices", status: "VERIFIED" },
  { code: "AI INTEGRATION", detail: "Practical intelligent systems", status: "DEPLOYED" },
  { code: "PROBLEM SOLVING", detail: "Data structures and algorithms", status: "300+ DSA" },
  { code: "CONTINUOUS LEARNING", detail: "Adaptable engineering mindset", status: "2027 CSE" },
];

const SKYLINE_BUILDINGS = [
  { x: 20, w: 46, h: 110, win: [28, 52, 76] },
  { x: 76, w: 60, h: 155, win: [35, 65, 95, 125] },
  { x: 148, w: 42, h: 95, win: [24, 52] },
  { x: 204, w: 68, h: 175, win: [40, 72, 104, 136] },
  { x: 286, w: 50, h: 120, win: [32, 64, 92] },
  { x: 350, w: 74, h: 190, win: [42, 78, 114, 150] },
  { x: 438, w: 48, h: 105, win: [26, 56] },
  { x: 500, w: 64, h: 162, win: [36, 70, 104, 134] },
  { x: 578, w: 54, h: 130, win: [30, 62, 94] },
  { x: 646, w: 70, h: 180, win: [44, 78, 112, 146] },
  { x: 730, w: 46, h: 115, win: [28, 58, 86] },
  { x: 790, w: 66, h: 150, win: [34, 68, 102] },
  { x: 870, w: 52, h: 125, win: [30, 60, 90] },
  { x: 936, w: 72, h: 170, win: [40, 74, 108, 140] },
  { x: 1022, w: 56, h: 110, win: [28, 58] },
  { x: 1092, w: 64, h: 145, win: [36, 70, 104] },
];

export function MetroJourney() {
  const [activeStation, setActiveStation] = useState(0);
  const [flapTick, setFlapTick] = useState(0);
  const triggerRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    triggerRefs.current.forEach((el, idx) => {
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveStation(idx);
          }
        },
        { rootMargin: "-35% 0px -45% 0px", threshold: 0.05 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  useEffect(() => {
    if (activeStation !== 3) return;
    let tick = 0;
    const id = setInterval(() => {
      tick += 1;
      setFlapTick(tick);
      if (tick >= 6) clearInterval(id);
    }, 90);
    return () => clearInterval(id);
  }, [activeStation]);

  const trainProgress = (activeStation / (STATIONS.length - 1)) * 74 + 6;

  return (
    <section
      id="journey"
      className="relative border-t border-[#24242B] bg-[#0B0B0F]"
    >
      {/* Desktop Sticky Cinema + Scroll-Driven Stations */}
      <div className="mx-auto max-w-7xl px-5 md:px-10 py-20 lg:py-0">
        {/* Route Header */}
        <div className="lg:sticky lg:top-16 z-20 bg-[#0B0B0F]/95 backdrop-blur-sm pt-6 pb-4 border-b border-[#24242B] flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-[#FF7138]" />
            <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#F4F2EA]">
              ENGINEERING LINE &mdash; KANPUR &rarr; THE FUTURE
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {STATIONS.map((st, idx) => {
              const active = idx === activeStation;
              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => {
                    setActiveStation(idx);
                    triggerRefs.current[idx]?.scrollIntoView({
                      behavior: "smooth",
                      block: "center",
                    });
                  }}
                  className={`rounded-full px-3 py-1 font-mono text-[10px] tracking-wider uppercase transition-colors cursor-pointer ${
                    active
                      ? "bg-[#FF7138] text-[#0B0B0F] font-bold"
                      : "border border-[#24242B] text-[#A4A4A9] hover:text-[#F4F2EA]"
                  }`}
                >
                  {st.id} {st.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Station 01 — About Me */}
        <div
          ref={(el) => {
            triggerRefs.current[0] = el;
          }}
          className="py-16 md:py-24 border-b border-[#24242B]/70"
        >
          <div className="grid gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-7 space-y-5">
              <span className="font-mono text-xs tracking-[0.18em] uppercase text-[#FF7138]">
                Station 01 &mdash; About Me
              </span>
              <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold tracking-[-0.03em] leading-[1.03] text-[#F4F2EA]">
                Building software that moves ideas forward.
              </h2>
              <p className="text-base sm:text-lg leading-relaxed text-[#A4A4A9] max-w-2xl">
                Final-year B.Tech Computer Science and Engineering student
                specializing in cybersecurity at Pranveer Singh Institute of
                Technology, Kanpur, with practical experience developing
                full-stack applications, AI-powered systems, and
                production-deployed software.
              </p>
            </div>

            <div className="lg:col-span-5 space-y-4 border-l border-[#24242B] pl-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#FF7138]">
                Verified Academic Record
              </p>
              <div className="space-y-4 text-sm">
                <div>
                  <p className="font-semibold text-[#F4F2EA]">
                    Pranveer Singh Institute of Technology, Kanpur
                  </p>
                  <p className="text-[#A4A4A9]">
                    B.Tech CSE (Cybersecurity Specialization) &middot; GPA 7.2 &middot; 2023&ndash;2027
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-[#F4F2EA]">
                    S.R. Education Centre, Kanpur
                  </p>
                  <p className="text-[#A4A4A9]">
                    CISCE Intermediate: 66.7% (2022) &middot; High School: 81.5% (2020)
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-[#F4F2EA]">
                    Lead Developer &mdash; VenueVerse
                  </p>
                  <p className="text-[#A4A4A9]">
                    Production AI venue discovery platform serving 200+ registered users.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Station 02 — What I Build */}
        <div
          ref={(el) => {
            triggerRefs.current[1] = el;
          }}
          className="py-16 md:py-24 border-b border-[#24242B]/70 space-y-10"
        >
          <div>
            <span className="font-mono text-xs tracking-[0.18em] uppercase text-[#FF7138]">
              Station 02 &mdash; What I Build
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#F4F2EA]">
              Six Core Engineering Capabilities
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CAPABILITIES.map((cap) => (
              <div
                key={cap.num}
                className="group rounded-xl border border-[#24242B] bg-[#111116] p-6 transition-colors hover:border-[#FF7138]/60"
              >
                <span className="font-mono text-xs text-[#FF7138]">{cap.num}</span>
                <h3 className="mt-2 font-display text-lg font-semibold text-[#F4F2EA]">
                  {cap.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A4A4A9]">
                  {cap.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Station 03 — Engineering in Numbers */}
        <div
          ref={(el) => {
            triggerRefs.current[2] = el;
          }}
          className="py-16 md:py-24 border-b border-[#24242B]/70 space-y-10"
        >
          <div>
            <span className="font-mono text-xs tracking-[0.18em] uppercase text-[#FF7138]">
              Station 03 &mdash; Proof &amp; Metrics
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#F4F2EA]">
              Engineering in Numbers
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-5 gap-6">
            <div className="border-t border-[#24242B] pt-4">
              <p className="font-display text-4xl sm:text-5xl font-bold text-[#FF7138]">
                <AnimatedCounter target={200} suffix="+" />
              </p>
              <p className="mt-2 font-mono text-xs text-[#A4A4A9]">
                VenueVerse Registered Users
              </p>
            </div>
            <div className="border-t border-[#24242B] pt-4">
              <p className="font-display text-4xl sm:text-5xl font-bold text-[#F4F2EA]">
                <AnimatedCounter target={300} suffix="+" />
              </p>
              <p className="mt-2 font-mono text-xs text-[#A4A4A9]">
                DSA Problems Solved
              </p>
            </div>
            <div className="border-t border-[#24242B] pt-4">
              <p className="font-display text-4xl sm:text-5xl font-bold text-[#F4F2EA]">
                <AnimatedCounter target={projects.length} />
              </p>
              <p className="mt-2 font-mono text-xs text-[#A4A4A9]">
                Shipped Projects
              </p>
            </div>
            <div className="border-t border-[#24242B] pt-4">
              <p className="font-display text-4xl sm:text-5xl font-bold text-[#F4F2EA]">
                <AnimatedCounter target={certificates.length} />
              </p>
              <p className="mt-2 font-mono text-xs text-[#A4A4A9]">
                Verified Certifications
              </p>
            </div>
            <div className="border-t border-[#24242B] pt-4">
              <p className="font-display text-4xl sm:text-5xl font-bold text-[#245C78]">
                2027
              </p>
              <p className="mt-2 font-mono text-xs text-[#A4A4A9]">
                B.Tech CSE Graduation
              </p>
            </div>
          </div>
        </div>

        {/* Station 04 — Why Work With Me (Animated Departure Board) */}
        <div
          ref={(el) => {
            triggerRefs.current[3] = el;
          }}
          className="py-16 md:py-24 border-b border-[#24242B]/70 space-y-8"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs tracking-[0.18em] uppercase text-[#FF7138]">
                Station 04 &mdash; Why Work With Me
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#F4F2EA]">
                Engineering Departure Board
              </h2>
            </div>
            <span className="font-mono text-xs text-[#A4A4A9]">
              PLATFORM 01 &middot; KANPUR CENTRAL
            </span>
          </div>

          <div className="rounded-2xl border border-[#24242B] bg-[#111116] overflow-hidden">
            {DEPARTURE_ROWS.map((row, idx) => (
              <div
                key={row.code}
                className="grid grid-cols-1 md:grid-cols-12 items-center gap-2 md:gap-4 px-5 py-4 border-b border-[#24242B] last:border-b-0 transition-opacity duration-300"
                style={{ opacity: flapTick >= idx ? 1 : 0.65 }}
              >
                <div className="md:col-span-4 font-mono text-xs sm:text-sm font-bold tracking-wider text-[#F4F2EA]">
                  {row.code}
                </div>
                <div className="md:col-span-6 text-sm text-[#A4A4A9]">
                  {row.detail}
                </div>
                <div className="md:col-span-2 md:text-right">
                  <span className="inline-block rounded bg-[#0B0B0F] border border-[#FF7138]/40 px-2.5 py-0.5 font-mono text-[10px] tracking-widest text-[#FF7138]">
                    {row.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Station 05 — Kanpur Metro Skyline & Arrival into Selected Works */}
        <div
          ref={(el) => {
            triggerRefs.current[4] = el;
          }}
          className="pt-16 pb-10 space-y-10"
        >
          <div className="text-center space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#24242B] bg-[#111116] px-4 py-1.5 font-mono text-xs text-[#FF7138]">
              <span className="h-2 w-2 rounded-full bg-[#FF7138]" />
              L1-05 &middot; NEXT STOP
            </span>
            <h2 className="font-display text-4xl sm:text-6xl md:text-7xl font-bold uppercase tracking-[-0.04em] text-[#F4F2EA]">
              SELECTED WORKS
            </h2>
            <a
              href="#works"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#FF7138] hover:underline"
            >
              Enter Showcase
              <ArrowDownRight size={14} />
            </a>
          </div>

          {/* Kanpur-inspired Dark Skyline + Moving Copper-Accent Metro Train */}
          <div className="relative h-48 sm:h-56 w-full overflow-hidden rounded-2xl border border-[#24242B] bg-[#0B0B0F]">
            <svg
              viewBox="0 0 1180 220"
              preserveAspectRatio="xMidYMax slice"
              className="h-full w-full"
              aria-hidden="true"
            >
              {SKYLINE_BUILDINGS.map((b, i) => (
                <g key={i}>
                  <rect
                    x={b.x}
                    y={195 - b.h}
                    width={b.w}
                    height={b.h}
                    fill="#111116"
                    stroke="#24242B"
                    strokeWidth="1"
                  />
                  {b.win.map((wy, wi) => (
                    <rect
                      key={wi}
                      x={b.x + 12}
                      y={195 - b.h + wy}
                      width="6"
                      height="6"
                      fill="#FF7138"
                      fillOpacity={wi % 2 === 0 ? "0.45" : "0.2"}
                    />
                  ))}
                </g>
              ))}
              {/* Railway Track */}
              <line x1="0" y1="196" x2="1180" y2="196" stroke="#24242B" strokeWidth="2" />
              <line x1="0" y1="201" x2="1180" y2="201" stroke="#FF7138" strokeOpacity="0.3" strokeWidth="1" />
            </svg>

            {/* Moving Futuristic Metro Train */}
            <div
              className="absolute bottom-[22px] transition-all duration-700 ease-out"
              style={{ left: `${trainProgress}%` }}
            >
              <div className="relative h-9 w-44 sm:w-56 rounded-t-xl rounded-b-sm border border-[#24242B] bg-[#16161d] shadow-[0_0_24px_rgba(255,113,56,0.2)] flex items-center justify-around px-3">
                {[0, 1, 2, 3].map((w) => (
                  <span
                    key={w}
                    className="h-3.5 w-7 rounded-sm bg-[#245C78]/40 border border-[#24242B]"
                  />
                ))}
                {/* Warm copper accent stripe */}
                <span className="absolute inset-x-0 bottom-1.5 h-0.5 bg-[#FF7138]" />
                {/* Headlight */}
                <span className="absolute -right-1 bottom-2 h-2 w-2 rounded-full bg-[#FF7138] shadow-[0_0_12px_#FF7138]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
