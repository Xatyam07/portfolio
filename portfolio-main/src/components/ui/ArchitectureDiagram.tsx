"use client";

import { useState } from "react";
import { ArrowRight, Layers } from "lucide-react";
import type { ArchitectureNode } from "~/types/data";

interface ArchitectureDiagramProps {
  nodes: ArchitectureNode[];
}

export function ArchitectureDiagram({ nodes }: ArchitectureDiagramProps) {
  const [activeId, setActiveId] = useState<string>(nodes[0]?.id ?? "");
  const activeNode = nodes.find((n) => n.id === activeId) ?? nodes[0];

  if (!nodes || nodes.length === 0) return null;

  return (
    <div className="rounded-2xl border border-[var(--ei-border)] bg-[#070B14] p-4 sm:p-5">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2 font-mono text-xs text-[#00D9FF]">
          <Layers size={14} />
          <span>INTERACTIVE SYSTEM ARCHITECTURE</span>
        </div>
        <span className="font-mono text-[11px] text-slate-400">
          Hover or tap node to inspect
        </span>
      </div>

      {/* Flow Nodes */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-2 overflow-x-auto pb-2">
        {nodes.map((node, index) => {
          const isSelected = node.id === activeId;
          return (
            <div
              key={node.id}
              className="flex flex-col md:flex-row items-center gap-2 flex-1 min-w-0"
            >
              <button
                type="button"
                onMouseEnter={() => setActiveId(node.id)}
                onFocus={() => setActiveId(node.id)}
                onClick={() => setActiveId(node.id)}
                className={`w-full rounded-xl border p-3 text-left transition-all cursor-pointer ${
                  isSelected
                    ? "border-[#00D9FF] bg-[#00D9FF]/10 shadow-[0_0_20px_rgba(0,217,255,0.18)]"
                    : "border-slate-800 bg-slate-900/70 hover:border-slate-600"
                }`}
              >
                <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Stage 0{index + 1}
                </p>
                <p className="mt-0.5 text-xs font-semibold text-slate-100 truncate">
                  {node.label}
                </p>
                <p className="mt-1 font-mono text-[11px] text-[#00D9FF] truncate">
                  {node.tech}
                </p>
              </button>

              {index < nodes.length - 1 && (
                <ArrowRight
                  size={16}
                  className="shrink-0 text-[#8B5CF6] rotate-90 md:rotate-0 animate-pulse"
                  aria-hidden="true"
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Active Node Explanation */}
      {activeNode && (
        <div className="mt-3 rounded-xl border border-slate-800/80 bg-slate-900/50 px-4 py-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs font-semibold text-[#00D9FF]">
              {activeNode.label}
            </span>
            <span className="text-slate-600">&bull;</span>
            <span className="font-mono text-xs text-[#A78BFA]">
              {activeNode.tech}
            </span>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-slate-300">
            {activeNode.description}
          </p>
        </div>
      )}
    </div>
  );
}
