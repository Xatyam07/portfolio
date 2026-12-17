"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  GraduationCap,
  Cpu,
  Compass,
  ShieldCheck,
  Target,
  MapPin,
  Code2,
  UserCheck,
} from "lucide-react";
import { personalInfo } from "~/data/personal";
import { AnimatedSection } from "~/components/ui/AnimatedSection";
import { SectionHeading } from "~/components/ui/SectionHeading";

interface AboutProps {
  profileImages?: string[];
}

export function About({ profileImages = [] }: AboutProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const imageCount = profileImages.length;
  const hasMultiple = imageCount > 1;

  const nextImage = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % imageCount);
  }, [imageCount]);

  useEffect(() => {
    if (!hasMultiple) return;
    const timer = setInterval(nextImage, 3500);
    return () => clearInterval(timer);
  }, [hasMultiple, nextImage]);

  return (
    <AnimatedSection id="about">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Engineering Profile"
          title="About Me"
          subtitle="Structured overview of my engineering background, focus areas, and academic foundation"
        />

        <div className="grid gap-4 md:grid-cols-12">
          {/* Card 1: Professional Introduction + Profile Carousel (spans 7 cols) */}
          <div className="md:col-span-7 ei-card ei-card-hover rounded-2xl p-6 flex flex-col sm:flex-row gap-6 items-center">
            <div className="relative h-44 w-44 shrink-0 overflow-hidden rounded-2xl border border-[var(--ei-border)] bg-[var(--ei-bg-secondary)]">
              {imageCount === 0 ? (
                <div className="flex h-full w-full items-center justify-center font-mono text-xs text-[var(--ei-text-secondary)]">
                  SM
                </div>
              ) : (
                <>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentIndex}
                      initial={hasMultiple ? { opacity: 0 } : false}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.45 }}
                      className="absolute inset-0"
                    >
                      <Image
                        src={profileImages[currentIndex]}
                        alt={`Satyam Mishra portrait ${currentIndex + 1}`}
                        fill
                        sizes="176px"
                        className="object-cover"
                      />
                    </motion.div>
                  </AnimatePresence>
                  {hasMultiple && (
                    <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
                      {profileImages.map((_, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => setCurrentIndex(i)}
                          aria-label={`View photo ${i + 1}`}
                          className={`h-1.5 rounded-full transition-all cursor-pointer ${
                            i === currentIndex
                              ? "w-5 bg-[var(--ei-accent-primary)]"
                              : "w-1.5 bg-white/50"
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>

            <div>
              <div className="flex items-center gap-2 font-mono text-xs text-[var(--ei-accent-primary)]">
                <UserCheck size={14} />
                <span>PROFESSIONAL INTRODUCTION</span>
              </div>
              <h3 className="mt-2 font-display text-xl font-semibold text-[var(--ei-text-primary)]">
                {personalInfo.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ei-text-secondary)]">
                {personalInfo.bio}
              </p>
            </div>
          </div>

          {/* Card 2: Educational Background (spans 5 cols) */}
          <div className="md:col-span-5 ei-card ei-card-hover rounded-2xl p-6">
            <div className="flex items-center gap-2 font-mono text-xs text-[var(--ei-accent-secondary)]">
              <GraduationCap size={14} />
              <span>EDUCATIONAL BACKGROUND</span>
            </div>
            <div className="mt-4 space-y-4">
              <div className="border-l-2 border-[var(--ei-accent-primary)]/50 pl-3.5">
                <p className="text-sm font-semibold text-[var(--ei-text-primary)]">
                  Pranveer Singh Institute of Technology
                </p>
                <p className="text-xs text-[var(--ei-accent-primary)]">
                  B.Tech in Computer Science Engineering
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-[var(--ei-text-secondary)]">
                  GPA: 7.2 &middot; Oct 2023 – Present &middot; Kanpur, India
                </p>
              </div>
              <div className="border-l-2 border-[var(--ei-accent-secondary)]/50 pl-3.5">
                <p className="text-sm font-semibold text-[var(--ei-text-primary)]">
                  S.R. Education Centre, Kanpur
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-[var(--ei-text-secondary)]">
                  CISCE Intermediate: 66.7% (2022)
                </p>
                <p className="font-mono text-[11px] text-[var(--ei-text-secondary)]">
                  CISCE High School: 81.5% (2020)
                </p>
              </div>
            </div>
          </div>

          {/* Card 3: Engineering Interests */}
          <div className="md:col-span-4 ei-card ei-card-hover rounded-2xl p-5">
            <div className="flex items-center gap-2 font-mono text-xs text-[var(--ei-accent-primary)]">
              <Compass size={14} />
              <span>ENGINEERING INTERESTS</span>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--ei-text-secondary)]">
              Distributed web architectures, real-time WebRTC/WebSocket systems,
              multimodal AI/ML pipelines, and practical application security.
            </p>
          </div>

          {/* Card 4: Current Technical Focus */}
          <div className="md:col-span-4 ei-card ei-card-hover rounded-2xl p-5">
            <div className="flex items-center gap-2 font-mono text-xs text-[var(--ei-accent-success)]">
              <Cpu size={14} />
              <span>CURRENT TECHNICAL FOCUS</span>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--ei-text-secondary)]">
              Production Next.js + FastAPI backends, PostgreSQL schema design,
              native Android engineering with Kotlin &amp; Jetpack Compose, and
              cloud deployment on Vercel &amp; Render.
            </p>
          </div>

          {/* Card 5: Development Philosophy */}
          <div className="md:col-span-4 ei-card ei-card-hover rounded-2xl p-5">
            <div className="flex items-center gap-2 font-mono text-xs text-[var(--ei-accent-secondary)]">
              <ShieldCheck size={14} />
              <span>DEVELOPMENT PHILOSOPHY</span>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--ei-text-secondary)]">
              End-to-end SDLC ownership—pairing clean, maintainable interfaces
              with secure REST APIs, predictable data flows, and observable
              deployments.
            </p>
          </div>

          {/* Card 6: Career Objectives */}
          <div className="md:col-span-4 ei-card ei-card-hover rounded-2xl p-5">
            <div className="flex items-center gap-2 font-mono text-xs text-[var(--ei-accent-primary)]">
              <Target size={14} />
              <span>CAREER OBJECTIVES</span>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--ei-text-secondary)]">
              Targeting Software Engineering, Full Stack, Backend, or AI
              Engineering roles where I can ship reliable products at scale.
            </p>
          </div>

          {/* Card 7: Location & Availability */}
          <div className="md:col-span-4 ei-card ei-card-hover rounded-2xl p-5">
            <div className="flex items-center gap-2 font-mono text-xs text-[var(--ei-accent-success)]">
              <MapPin size={14} />
              <span>LOCATION &amp; AVAILABILITY</span>
            </div>
            <p className="mt-2.5 text-sm font-medium text-[var(--ei-text-primary)]">
              {personalInfo.location}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[var(--ei-text-secondary)]">
              Available for remote internships, full-time SDE roles (2027
              grad), and collaborative engineering projects.
            </p>
          </div>

          {/* Card 8: Problem-Solving Experience */}
          <div className="md:col-span-4 ei-card ei-card-hover rounded-2xl p-5">
            <div className="flex items-center gap-2 font-mono text-xs text-[var(--ei-accent-secondary)]">
              <Code2 size={14} />
              <span>PROBLEM-SOLVING</span>
            </div>
            <p className="mt-2.5 text-sm font-medium text-[var(--ei-text-primary)]">
              300+ DSA Problems Solved
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[var(--ei-text-secondary)]">
              Consistent algorithmic practice across LeetCode &amp; GeeksforGeeks
              alongside OS, DBMS, Cryptography, and Computer Networks.
            </p>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
