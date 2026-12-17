import React from 'react';
import { RotateCcw } from 'lucide-react';
import { DiagramFlow, DiagramNode } from '../types';

const toneClasses: Record<NonNullable<DiagramNode['tone']>, string> = {
  slate:
    'bg-slate-100 border-slate-300 text-slate-900 dark:bg-slate-800/90 dark:border-slate-600 dark:text-slate-100',
  sky: 'bg-sky-50 border-sky-400 text-sky-950 dark:bg-sky-950/60 dark:border-sky-600 dark:text-sky-100',
  purple:
    'bg-indigo-50 border-indigo-400 text-indigo-950 dark:bg-indigo-950/60 dark:border-indigo-500 dark:text-indigo-100',
  emerald:
    'bg-emerald-50 border-emerald-400 text-emerald-950 dark:bg-emerald-950/60 dark:border-emerald-500 dark:text-emerald-100',
  amber:
    'bg-amber-50 border-amber-400 text-amber-950 dark:bg-amber-950/60 dark:border-amber-500 dark:text-amber-100',
  rose: 'bg-rose-50 border-rose-400 text-rose-950 dark:bg-rose-950/60 dark:border-rose-500 dark:text-rose-100',
};

interface FlowDiagramProps {
  diagram: DiagramFlow;
  activeIdx?: number;
}

export const FlowDiagram: React.FC<FlowDiagramProps> = ({ diagram, activeIdx }) => {
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-700/90 bg-slate-50/70 dark:bg-slate-950/60 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-sky-700 dark:text-sky-300">
          <span className="w-2 h-2 rounded-full bg-sky-500 animate-pulse" aria-hidden="true" />
          {diagram.title}
        </span>
        <span className="text-xs text-slate-500 dark:text-slate-400">{diagram.caption}</span>
      </div>

      <div className="flex flex-col md:flex-row items-stretch md:items-center gap-2">
        {diagram.nodes.map((node, idx) => {
          const isActive = activeIdx === idx;
          const tone = toneClasses[node.tone ?? 'slate'];
          return (
            <React.Fragment key={node.id}>
              <div
                className={`relative flex-1 min-w-0 rounded-xl border-2 px-3 py-2.5 text-center transition-all duration-200 hover:-translate-y-0.5 shadow-sm ${tone} ${
                  isActive
                    ? 'ring-2 ring-sky-500 ring-offset-2 dark:ring-offset-slate-900 scale-[1.03]'
                    : ''
                }`}
              >
                <span className="absolute -top-2.5 left-2.5 rounded-md bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 px-1.5 py-0.5 text-[9px] font-mono font-extrabold">
                  0{idx + 1}
                </span>
                <div className="text-xs sm:text-sm font-bold leading-snug mt-0.5">{node.label}</div>
                {node.sublabel && (
                  <div className="text-[11px] sm:text-xs opacity-80 mt-0.5 leading-tight">{node.sublabel}</div>
                )}
              </div>
              {idx < diagram.nodes.length - 1 && (
                <svg
                  viewBox="0 0 28 16"
                  className="w-7 h-4 shrink-0 self-center rotate-90 md:rotate-0 text-sky-500 dark:text-sky-400"
                  aria-hidden="true"
                >
                  <line
                    x1="2"
                    y1="8"
                    x2="20"
                    y2="8"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    className="flow-line-animated"
                  />
                  <polygon points="19,3 27,8 19,13" fill="currentColor" />
                </svg>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {diagram.cycleLabel && (
        <div className="mt-3 flex items-center justify-center gap-1.5 text-xs font-mono font-semibold text-sky-700 dark:text-sky-300">
          <RotateCcw className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '6s' }} aria-hidden="true" />
          <span>{diagram.cycleLabel}</span>
        </div>
      )}
    </div>
  );
};
