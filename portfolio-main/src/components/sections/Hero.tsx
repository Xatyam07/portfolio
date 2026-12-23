"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Github, Linkedin, Mail } from "lucide-react";
import { personalInfo } from "~/data/personal";
import { AudioIntroButton } from "~/components/ui/AudioIntroButton";

const BLIND_COUNT = 24;

const PILLARS = [
  { num: "#01", label: "Full-Stack Web", chapter: "Full-Stack" },
  { num: "#02", label: "Real-Time Systems", chapter: "Real-Time" },
  { num: "#03", label: "AI & Security", chapter: "AI Platforms" },
  { num: "#04", label: "Android & Cloud", chapter: "Android & Cloud" },
];

interface HeroProps {
  profileImage?: string;
}

export function Hero({ profileImage = "/profile/hero-cinematic.webp" }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollProg, setScrollProg] = useState(0);
  const [mouseX, setMouseX] = useState<number | null>(null);
  const [mouseY, setMouseY] = useState<number | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const maxScroll = el.offsetHeight - window.innerHeight;
      if (maxScroll <= 0) {
        setScrollProg(0);
        return;
      }
      const p = Math.min(1, Math.max(0, -rect.top / maxScroll));
      setScrollProg(p);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll 0..0.45 opens the blinds; 0.45..1 cycles chapters
  const blindsOpen = Math.min(1, scrollProg / 0.42);
  const coverOpacity = Math.max(0, 1 - scrollProg / 0.25);
  const revealOpacity = Math.min(1, Math.max(0, (scrollProg - 0.18) / 0.25));
  const activeChapter = Math.min(3, Math.floor(Math.max(0, scrollProg - 0.3) / 0.18));

  const githubUrl =
    personalInfo.socials.find((s) => s.platform === "GitHub")?.url ??
    "https://github.com/Xatyam07";
  const linkedinUrl =
    personalInfo.socials.find((s) => s.platform === "LinkedIn")?.url ??
    "https://www.linkedin.com/in/satyam-mishra-786by4/";

  const parallaxX = mouseX !== null ? (mouseX - 0.5) * -18 : 0;
  const parallaxY = mouseY !== null ? (mouseY - 0.5) * -12 : 0;

  return (
    <section
      id="cover"
      ref={sectionRef}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setMouseX((e.clientX - rect.left) / rect.width);
        setMouseY((e.clientY - rect.top) / rect.height);
      }}
      onMouseLeave={() => {
        setMouseX(null);
        setMouseY(null);
      }}
      className="relative h-[220vh] md:h-[320vh] bg-[#0a0a0f]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Background Portrait with cinematic metro environment & cursor parallax */}
        <div className="absolute inset-0">
          <Image
            src={profileImage}
            alt="Satyam Mishra in cinematic metro environment"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[center_22%] md:object-[center_18%] brightness-95 contrast-105 transition-transform duration-300 ease-out"
            style={{
              transform: `translate3d(${parallaxX}px, ${parallaxY}px, 0) scale(${1.06 - blindsOpen * 0.04})`,
            }}
          />
          {/* Deep studio gradient & warm rim glow */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 65% 58%, rgba(255,85,0,0.28), transparent 45%), linear-gradient(90deg, rgba(10,10,15,0.92) 0%, rgba(10,10,15,0.45) 50%, rgba(10,10,15,0.88) 100%), linear-gradient(180deg, rgba(10,10,15,0.55) 0%, transparent 35%, rgba(10,10,15,0.9) 100%)",
            }}
          />
        </div>

        {/* Interactive Venetian Window Blinds */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 flex"
        >
          {Array.from({ length: BLIND_COUNT }).map((_, i) => {
            const slatCenter = (i + 0.5) / BLIND_COUNT;
            const cursorDist =
              mouseX !== null ? Math.abs(mouseX - slatCenter) : 1;
            const cursorPeek =
              mouseX !== null ? Math.max(0, 1 - cursorDist * 4.5) * 0.72 : 0;
            const openAmount = Math.min(1, blindsOpen + cursorPeek);
            const scaleX = Math.max(0.02, 1 - openAmount * 0.98);

            return (
              <div
                key={i}
                className="h-full flex-1 border-r border-white/[0.04] bg-[#0a0a0f]/95 origin-left transition-transform duration-150 ease-out"
                style={{
                  transform: `scaleX(${scaleX})`,
                  opacity: openAmount > 0.96 ? 0 : 1,
                }}
              />
            );
          })}
        </div>

        {/* Ambient orange glow behind closed blinds */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[24%] top-[54%] z-10 h-56 w-56 -translate-y-1/2 rounded-full bg-[#ff5500]/35 blur-[80px] transition-opacity duration-500"
          style={{ opacity: coverOpacity }}
        />

        {/* Layer 1: Initial Cover Typography (fades out as you scroll) */}
        <div
          className="relative z-20 flex h-full flex-col justify-between px-6 pt-24 pb-6 md:px-16"
          style={{
            opacity: coverOpacity,
            pointerEvents: coverOpacity > 0.1 ? "auto" : "none",
          }}
        >
          <div className="my-auto max-w-5xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#f5f2ea]/15 bg-[#0a0a0f]/70 px-3.5 py-1.5 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#ff5500]" />
              <span className="font-mono text-[11px] text-[#f5f2ea]/85">
                Available for work &middot; 2027 grad
              </span>
            </div>

            <h1 className="mt-5 font-sans text-[clamp(3.3rem,11.5vw,9.9rem)] font-bold uppercase leading-[0.88] tracking-[-0.04em]">
              <span className="block text-[#f5f2ea]">SATYAM</span>
              <span className="block text-stroke-ink">MISHRA</span>
            </h1>

            <p className="mt-6 max-w-md text-sm sm:text-base leading-relaxed text-[#f5f2ea]/75">
              Engineered for the real world. Built with industry-focused
              practices. Founder &amp; Lead Developer of VenueVerse (200+
              users) &mdash; move your cursor to peek through the blinds.
            </p>
          </div>

          <div className="flex items-center justify-between border-t border-[#f5f2ea]/10 pt-4 font-mono text-[11px] text-[#f5f2ea]/55">
            <span>Portfolio, 2026</span>
            <span>{personalInfo.location}</span>
            <a
              href="#journey"
              className="hover:text-[#ff5500] transition-colors"
            >
              Scroll &darr;
            </a>
          </div>
        </div>

        {/* Layer 2: Revealed Showcase Overlay (fades in as blinds open) */}
        <div
          className="absolute inset-0 z-20 flex flex-col justify-between px-6 pt-24 pb-8 md:px-16"
          style={{
            opacity: revealOpacity,
            pointerEvents: revealOpacity > 0.2 ? "auto" : "none",
          }}
        >
          {/* Left: Satyam Builds + 4 Pillars */}
          <div className="my-auto grid gap-8 md:grid-cols-12 items-end">
            <div className="md:col-span-7">
              <p className="font-mono text-xs text-[#ff5500]">
                Hey, welcome to
              </p>
              <h2 className="mt-1 font-sans text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[0.95]">
                <span className="block text-[#f5f2ea]">Satyam</span>
                <span className="block text-[#f5f2ea]/55">Builds.</span>
              </h2>

              <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-xl">
                {PILLARS.map((p, idx) => (
                  <div
                    key={p.num}
                    className={`border-t pt-2.5 transition-colors ${
                      activeChapter === idx
                        ? "border-[#ff5500]"
                        : "border-[#f5f2ea]/20"
                    }`}
                  >
                    <p className="font-mono text-[11px] text-[#ff5500]">
                      {p.num}
                    </p>
                    <p className="mt-1 text-xs font-medium text-[#f5f2ea]/90">
                      {p.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom-right statement */}
            <div className="md:col-span-5 md:text-right">
              <p className="font-sans text-xl sm:text-2xl font-bold text-[#f5f2ea]">
                Engineered for the real world.
              </p>
              <p className="mt-2 ml-auto max-w-sm text-xs sm:text-sm leading-relaxed text-[#f5f2ea]/70">
                Built with industry-focused practices. From VenueVerse (200+
                registered users) to real-time Kotlin Android &amp; AI systems
                &mdash; built beyond the classroom and shipped to production.
              </p>
            </div>
          </div>

          {/* Right Vertical Chapter Indicator */}
          <nav
            aria-label="Engineering pillars"
            className="hidden md:flex absolute right-10 top-1/2 -translate-y-1/2 flex-col items-end gap-3"
          >
            {PILLARS.map((p, idx) => {
              const active = activeChapter === idx;
              return (
                <div key={p.num} className="flex items-center gap-2">
                  {active && (
                    <span className="font-mono text-[11px] text-[#f5f2ea]/80">
                      {p.chapter}
                    </span>
                  )}
                  <span
                    className={`font-mono font-bold transition-all ${
                      active
                        ? "text-xl text-[#ff5500]"
                        : "text-xs text-[#f5f2ea]/30"
                    }`}
                  >
                    0{idx + 1}
                  </span>
                </div>
              );
            })}
          </nav>

          {/* Bottom Bar: Listen Intro + Social Icons */}
          <div className="flex items-center justify-between gap-4">
            <AudioIntroButton />

            <div className="flex items-center gap-5 text-[#f5f2ea]/65">
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="hover:text-[#ff5500] transition-colors"
              >
                <Github size={17} />
              </a>
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="hover:text-[#ff5500] transition-colors"
              >
                <Linkedin size={17} />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                aria-label="Email"
                className="hover:text-[#ff5500] transition-colors"
              >
                <Mail size={17} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
