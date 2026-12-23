"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { ExternalLink, Github, Globe, Download, ArrowUpRight } from "lucide-react";
import { projects } from "~/data/projects";
import type { Project } from "~/types/data";
import { ProjectCaseStudyModal } from "~/components/ui/ProjectCaseStudyModal";

interface Particle {
  x: number;
  y: number;
  tx: number;
  ty: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
}

function ParticleLogoCanvas({
  imageSrc,
  projectNumber,
  projectTitle,
}: {
  imageSrc: string;
  projectNumber: string;
  projectTitle: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const pointerRef = useRef({ x: -999, y: -999, active: false });
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReducedMotion(mq.matches);
    const timer = setTimeout(onChange, 0);
    mq.addEventListener("change", onChange);
    return () => {
      clearTimeout(timer);
      mq.removeEventListener("change", onChange);
    };
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = 420;
    const H = 300;
    canvas.width = W;
    canvas.height = H;

    let cancelled = false;
    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.src = imageSrc;

    img.onload = () => {
      if (cancelled) return;
      const off = document.createElement("canvas");
      const sw = 84;
      const sh = 60;
      off.width = sw;
      off.height = sh;
      const octx = off.getContext("2d");
      if (!octx) return;
      octx.drawImage(img, 0, 0, sw, sh);
      const data = octx.getImageData(0, 0, sw, sh).data;

      const targets: { x: number; y: number; color: string }[] = [];
      for (let y = 0; y < sh; y += 2) {
        for (let x = 0; x < sw; x += 2) {
          const idx = (y * sw + x) * 4;
          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];
          const a = data[idx + 3];
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;
          if (a > 60 && lum > 22) {
            const px = (x / sw) * (W - 60) + 30;
            const py = (y / sh) * (H - 40) + 20;
            const useAccent = lum < 90;
            const color = useAccent
              ? "rgba(255, 113, 56, 0.85)"
              : `rgba(${Math.min(255, r + 35)}, ${Math.min(255, g + 30)}, ${Math.min(255, b + 25)}, 0.92)`;
            targets.push({ x: px, y: py, color });
          }
        }
      }

      const maxP = window.innerWidth < 768 ? 380 : 820;
      const step = Math.max(1, Math.floor(targets.length / maxP));
      const sampled = targets.filter((_, i) => i % step === 0).slice(0, maxP);

      const prev = particlesRef.current;
      particlesRef.current = sampled.map((t, i) => {
        const old = prev[i % Math.max(1, prev.length)];
        return {
          x: old ? old.x : W / 2 + (Math.random() - 0.5) * 180,
          y: old ? old.y : H / 2 + (Math.random() - 0.5) * 140,
          tx: t.x,
          ty: t.y,
          vx: 0,
          vy: 0,
          color: t.color,
          size: 2.1,
        };
      });
    };

    let raf = 0;
    const render = () => {
      ctx.clearRect(0, 0, W, H);
      const pts = particlesRef.current;
      const ptr = pointerRef.current;

      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        const dx = p.tx - p.x;
        const dy = p.ty - p.y;
        p.vx += dx * 0.085;
        p.vy += dy * 0.085;

        if (ptr.active) {
          const pdx = p.x - ptr.x;
          const pdy = p.y - ptr.y;
          const dist = Math.hypot(pdx, pdy);
          if (dist < 64 && dist > 1) {
            const force = (64 - dist) / 64;
            p.vx += (pdx / dist) * force * 3.2;
            p.vy += (pdy / dist) * force * 3.2;
          }
        }

        p.vx *= 0.8;
        p.vy *= 0.8;
        p.x += p.vx;
        p.y += p.vy;

        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.size, p.size);
      }
      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
    };
  }, [imageSrc, reducedMotion]);

  return (
    <div
      className="relative rounded-2xl border border-[#24242B] bg-[#111116] p-5 sm:p-6 overflow-hidden"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current = {
          x: ((e.clientX - rect.left) / rect.width) * 420,
          y: ((e.clientY - rect.top) / rect.height) * 300,
          active: true,
        };
      }}
      onMouseLeave={() => {
        pointerRef.current.active = false;
      }}
    >
      <div className="flex items-center justify-between mb-3">
        <span className="font-mono text-xs text-[#FF7138]">
          PLATFORM {projectNumber}
        </span>
        <span className="font-mono text-[11px] uppercase tracking-wider text-[#A4A4A9]">
          {projectTitle}
        </span>
      </div>

      {reducedMotion ? (
        <div className="relative aspect-[14/10] w-full overflow-hidden rounded-xl bg-[#0B0B0F]">
          <Image
            src={imageSrc}
            alt={projectTitle}
            fill
            sizes="420px"
            className="object-contain p-2"
          />
        </div>
      ) : (
        <canvas
          ref={canvasRef}
          className="w-full h-auto aspect-[14/10] rounded-xl bg-[#0B0B0F]"
          aria-label={`Interactive particle representation of ${projectTitle}`}
        />
      )}

      <div className="mt-4 flex items-center justify-between font-mono text-[11px] text-[#A4A4A9]">
        <span>Move cursor to interact</span>
        <span className="text-[#FF7138]">WebGL / Canvas Particle Morph</span>
      </div>
    </div>
  );
}

export function Projects() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const handler = (e: Event) => {
      const custom = e as CustomEvent<{ id: string }>;
      const found = projects.find((p) => p.id === custom.detail?.id);
      if (found) setSelectedProject(found);
    };
    window.addEventListener("open-project-case-study", handler);
    return () => window.removeEventListener("open-project-case-study", handler);
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    itemRefs.current.forEach((el, idx) => {
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveIndex(idx);
        },
        { rootMargin: "-35% 0px -45% 0px", threshold: 0.1 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const activeProject = projects[activeIndex] ?? projects[0];

  return (
    <section
      id="works"
      className="border-t border-[#24242B] bg-[#0B0B0F] py-24 md:py-32 px-5 md:px-10"
    >
      <div id="projects" className="mx-auto max-w-7xl space-y-14">
        <div>
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#FF7138]">
            Selected Works &middot; Particle Showcase
          </p>
          <h2 className="mt-3 font-display text-4xl sm:text-6xl font-bold uppercase tracking-[-0.04em] text-[#F4F2EA]">
            Shipped Platforms
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Sticky Particle Canvas */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
            <ParticleLogoCanvas
              imageSrc={activeProject.image}
              projectNumber={String(activeIndex + 1).padStart(2, "0")}
              projectTitle={activeProject.title}
            />

            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#24242B] bg-[#111116]">
              <Image
                src={activeProject.image}
                alt={activeProject.title}
                fill
                sizes="(max-width: 1024px) 100vw, 420px"
                className="object-cover object-top"
              />
            </div>
          </div>

          {/* Right Vertically Scrolling Project Column */}
          <div className="lg:col-span-7 space-y-6">
            {projects.map((project, idx) => {
              const num = String(idx + 1).padStart(2, "0");
              const isActive = idx === activeIndex;

              return (
                <article
                  key={project.id}
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  data-cursor="VIEW"
                  className={`rounded-2xl border p-6 sm:p-8 transition-all cursor-pointer ${
                    isActive
                      ? "border-[#FF7138] bg-[#111116] shadow-[0_18px_40px_-24px_rgba(255,113,56,0.35)]"
                      : "border-[#24242B] bg-[#111116]/60 hover:border-[#F4F2EA]/25"
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xl font-bold text-[#FF7138]">
                      {num}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A4A4A9]">
                      {project.category ?? "Software Engineering"}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-[#F4F2EA]">
                    {project.title}
                  </h3>
                  {project.subtitle && (
                    <p className="mt-1 font-mono text-xs text-[#FF7138]">
                      {project.subtitle}
                    </p>
                  )}

                  <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#A4A4A9]">
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.techStack.slice(0, 8).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[#24242B] bg-[#0B0B0F] px-3 py-1 font-mono text-[11px] text-[#F4F2EA]/80"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div
                    className="mt-6 flex flex-wrap items-center gap-3 pt-4 border-t border-[#24242B]"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F2EA] px-4 py-2 text-xs font-semibold text-[#0B0B0F] hover:bg-[#FF7138] transition-colors"
                      >
                        <ExternalLink size={13} />
                        Live Demo
                      </a>
                    )}

                    {project.websiteUrl && (
                      <a
                        href={project.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F2EA] px-4 py-2 text-xs font-semibold text-[#0B0B0F] hover:bg-[#FF7138] transition-colors"
                      >
                        <Globe size={13} />
                        Visit Website
                      </a>
                    )}

                    {project.downloadUrl && (
                      <a
                        href={project.downloadUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#FF7138]/60 px-4 py-2 text-xs font-semibold text-[#FF7138] hover:bg-[#FF7138] hover:text-[#0B0B0F] transition-colors"
                      >
                        <Download size={13} />
                        Download App
                      </a>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#24242B] px-4 py-2 text-xs font-medium text-[#F4F2EA] hover:border-[#FF7138] transition-colors"
                      >
                        <Github size={13} />
                        GitHub
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="ml-auto inline-flex items-center gap-1 font-mono text-xs text-[#FF7138] hover:underline cursor-pointer"
                    >
                      Case Study
                      <ArrowUpRight size={13} />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      <ProjectCaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
