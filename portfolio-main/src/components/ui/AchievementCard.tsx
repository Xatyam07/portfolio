"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Eye, X } from "lucide-react";

interface AchievementCardProps {
  achievement: {
    company: string;
    role: string;
    date: string;
    banner: string;
    image: string;
    description: string;
  };
}

export default function AchievementCard({ achievement }: AchievementCardProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <article className="group ei-card ei-card-hover flex flex-col overflow-hidden rounded-2xl">
        <div className="relative h-40 w-full overflow-hidden border-b border-[var(--ei-border)]">
          <Image
            src={achievement.banner}
            alt={achievement.company}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/45 to-[#070B14]" />
          <span className="absolute bottom-3 left-4 rounded-full border border-[var(--ei-accent-primary)]/40 bg-[#070B14]/85 px-2.5 py-0.5 font-mono text-[10px] text-[#00D9FF] backdrop-blur-sm">
            Verified Record
          </span>
        </div>

        <div className="flex flex-1 flex-col justify-between p-5">
          <div>
            <h3 className="font-display text-lg font-bold text-[var(--ei-text-primary)]">
              {achievement.role}
            </h3>
            <p className="mt-1 text-sm font-semibold text-[var(--ei-accent-primary)]">
              {achievement.company}
            </p>
            <p className="mt-3 text-xs leading-relaxed text-[var(--ei-text-secondary)]">
              {achievement.description}
            </p>
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-[var(--ei-border)] pt-3">
            <span className="font-mono text-[11px] text-[var(--ei-text-secondary)]">
              {achievement.date}
            </span>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--ei-border)] bg-[var(--ei-bg-primary)]/60 px-3 py-1.5 text-xs font-medium text-[var(--ei-text-primary)] hover:border-[var(--ei-border-hover)] hover:text-[var(--ei-accent-primary)] transition-colors cursor-pointer"
            >
              <Eye size={13} />
              View Document
            </button>
          </div>
        </div>
      </article>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`${achievement.company} — ${achievement.role}`}
          onClick={() => setOpen(false)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-4xl overflow-auto rounded-2xl border border-[var(--ei-border)] bg-[#0B1120] p-2"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close document preview"
              className="sticky top-2 float-right z-10 rounded-lg bg-black/80 p-2 text-white hover:bg-black cursor-pointer"
            >
              <X size={18} />
            </button>

            <Image
              src={achievement.image}
              alt={`${achievement.company} ${achievement.role}`}
              width={1400}
              height={1800}
              className="h-auto w-full rounded-xl"
            />
          </div>
        </div>
      )}
    </>
  );
}
