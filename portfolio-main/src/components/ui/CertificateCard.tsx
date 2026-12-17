"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Eye, ExternalLink, X, FileText, ShieldCheck } from "lucide-react";
import type { Certificate } from "~/types/data";

interface CertificateCardProps {
  certificate: Certificate;
}

export function CertificateCard({ certificate }: CertificateCardProps) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <>
      <article className="ei-card ei-card-hover flex flex-col overflow-hidden rounded-2xl">
        <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[var(--ei-border)] bg-[#070B14]">
          <Image
            src={certificate.image}
            alt={`${certificate.title} certificate issued by ${certificate.issuer}`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover object-top"
          />
          {certificate.category && (
            <span className="absolute top-3 left-3 rounded-full border border-[var(--ei-accent-primary)]/40 bg-[#070B14]/85 px-2.5 py-0.5 font-mono text-[10px] text-[#00D9FF] backdrop-blur-md">
              {certificate.category}
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col justify-between p-4">
          <div>
            <h3 className="font-display text-base font-bold text-[var(--ei-text-primary)] leading-snug">
              {certificate.title}
            </h3>

            <p className="mt-1.5 text-sm font-medium text-[var(--ei-accent-primary)]">
              {certificate.issuer}
            </p>

            <p className="mt-0.5 font-mono text-xs text-[var(--ei-text-secondary)]">
              {certificate.date}
            </p>

            {certificate.credentialId && (
              <p className="mt-1.5 flex items-center gap-1 font-mono text-[11px] text-[var(--ei-text-secondary)]">
                <ShieldCheck size={12} className="text-[var(--ei-accent-success)]" />
                ID: {certificate.credentialId}
              </p>
            )}
          </div>

          <div className="mt-4 flex flex-wrap gap-2 border-t border-[var(--ei-border)] pt-3">
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--ei-border)] bg-[var(--ei-bg-primary)]/60 px-3 py-1.5 text-xs font-medium text-[var(--ei-text-primary)] transition-colors hover:border-[var(--ei-border-hover)] hover:text-[var(--ei-accent-primary)] cursor-pointer"
            >
              <Eye size={13} />
              View Certificate
            </button>

            {certificate.verifyUrl && (
              <a
                href={certificate.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--ei-accent-primary)]/35 bg-[var(--ei-accent-primary)]/10 px-3 py-1.5 text-xs font-medium text-[var(--ei-accent-primary)] transition-colors hover:bg-[var(--ei-accent-primary)]/20"
              >
                <ExternalLink size={13} />
                Verify Credential
              </a>
            )}
          </div>
        </div>
      </article>

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={certificate.title}
          onClick={() => setIsOpen(false)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[var(--ei-border)] bg-[#0B1120] text-slate-100 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 border-b border-slate-800 px-5 py-4">
              <div>
                <h4 className="font-display text-base font-semibold text-white">
                  {certificate.title}
                </h4>
                <p className="font-mono text-xs text-slate-400">
                  {certificate.issuer} &middot; {certificate.date}
                  {certificate.credentialId && ` · ID: ${certificate.credentialId}`}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {certificate.pdfUrl && (
                  <a
                    href={certificate.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800/70 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-[#00D9FF]/50 hover:text-[#00D9FF]"
                  >
                    <FileText size={14} />
                    Open PDF
                  </a>
                )}
                {certificate.verifyUrl && (
                  <a
                    href={certificate.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#00D9FF]/40 bg-[#00D9FF]/10 px-3 py-1.5 text-xs font-medium text-[#00D9FF] hover:bg-[#00D9FF]/20"
                  >
                    <ExternalLink size={14} />
                    Verify Credential
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close certificate preview"
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="relative flex-1 overflow-auto bg-[#070B14] p-4">
              <div className="relative mx-auto flex justify-center">
                <Image
                  src={certificate.image}
                  alt={certificate.title}
                  width={1200}
                  height={900}
                  className="max-h-[75vh] w-auto rounded-lg object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
