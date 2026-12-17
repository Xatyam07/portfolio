"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Eye, ExternalLink, X, FileText } from "lucide-react";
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
      <div className="bento-card flex flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/50 backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:border-red-500/30">
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-950">
          <Image
            src={certificate.image}
            alt={certificate.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover object-top"
          />
        </div>

        <div className="flex flex-1 flex-col justify-between p-4">
          <div>
            <h3 className="text-lg font-bold text-white">
              {certificate.title}
            </h3>

            <p className="mt-2 text-red-400">{certificate.issuer}</p>

            <p className="text-sm text-zinc-400">{certificate.date}</p>

            {certificate.credentialId && (
              <p className="mt-1.5 font-mono text-xs text-zinc-500">
                ID: {certificate.credentialId}
              </p>
            )}
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-300 cursor-pointer"
            >
              <Eye size={14} />
              View Certificate
            </button>

            {certificate.verifyUrl && (
              <a
                href={certificate.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-red-500/25 bg-red-500/10 px-3 py-1.5 text-xs font-medium text-red-400 transition-colors hover:bg-red-500/20 hover:text-red-300"
              >
                <ExternalLink size={14} />
                Verify Credential
              </a>
            )}
          </div>
        </div>
      </div>

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={certificate.title}
          onClick={() => setIsOpen(false)}
        >
          <div
            className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-zinc-800 px-5 py-4">
              <div>
                <h4 className="text-base font-semibold text-white">
                  {certificate.title}
                </h4>
                <p className="text-xs text-zinc-400">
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
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-red-500/40 hover:text-red-300"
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
                    className="inline-flex items-center gap-1.5 rounded-lg border border-red-500/25 bg-red-500/10 px-3 py-1.5 text-xs font-medium text-red-400 transition-colors hover:bg-red-500/20"
                  >
                    <ExternalLink size={14} />
                    Verify Credential
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close certificate preview"
                  className="rounded-lg p-1.5 text-zinc-400 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="relative flex-1 overflow-auto bg-zinc-900/50 p-4">
              <div className="relative mx-auto flex justify-center">
                <Image
                  src={certificate.image}
                  alt={certificate.title}
                  width={1200}
                  height={900}
                  className="max-h-[72vh] w-auto rounded-lg object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
