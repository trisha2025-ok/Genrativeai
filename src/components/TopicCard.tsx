import React from 'react';
import { CheckCircle2, ChevronDown, ChevronUp, Circle } from 'lucide-react';
import { usePlaygroundStore } from '../store/usePlaygroundStore';

interface TopicCardProps {
  id: string;
  title: string;
  summary: string;
  badge?: string;
  accentBorderClass?: string;
  isExpanded: boolean;
  onToggleExpand: () => void;
  extraAction?: React.ReactNode;
  children: React.ReactNode;
}

export const TopicCard: React.FC<TopicCardProps> = ({
  id,
  title,
  summary,
  badge,
  accentBorderClass = 'border-l-sky-500',
  isExpanded,
  onToggleExpand,
  extraAction,
  children,
}) => {
  const studiedIds = usePlaygroundStore((s) => s.studiedIds);
  const toggleStudied = usePlaygroundStore((s) => s.toggleStudied);
  const isStudied = studiedIds.includes(id);

  return (
    <article
      className={`eng-card rounded-2xl border border-slate-200 dark:border-slate-700 border-l-4 ${accentBorderClass} bg-white dark:bg-slate-900 shadow-sm overflow-hidden`}
    >
      {/* Clickable Header + Friendly TL;DR */}
      <div className="p-4 sm:p-5 flex flex-col gap-2.5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <button
            type="button"
            onClick={onToggleExpand}
            aria-expanded={isExpanded}
            className="text-left flex-1 min-w-[220px] group"
          >
            <div className="flex flex-wrap items-center gap-2">
              {badge && (
                <span className="rounded-full bg-sky-100 dark:bg-sky-900/50 px-2.5 py-0.5 text-[11px] font-bold text-sky-800 dark:text-sky-200">
                  {badge}
                </span>
              )}
              {isStudied && (
                <span className="rounded-full bg-emerald-100 dark:bg-emerald-900/50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800 dark:text-emerald-200">
                  Studied
                </span>
              )}
            </div>
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white mt-1 group-hover:text-sky-700 dark:group-hover:text-sky-300 transition-colors">
              {title}
            </h3>
          </button>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {extraAction}
            <button
              type="button"
              onClick={() => toggleStudied(id)}
              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-bold transition-colors ${
                isStudied
                  ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300'
                  : 'border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-300 hover:border-emerald-400'
              }`}
              title="Track your study progress"
            >
              {isStudied ? (
                <CheckCircle2 className="w-3.5 h-3.5" />
              ) : (
                <Circle className="w-3.5 h-3.5" />
              )}
              <span>{isStudied ? 'Studied' : 'Mark Studied'}</span>
            </button>

            <button
              type="button"
              onClick={onToggleExpand}
              aria-label={isExpanded ? `Collapse ${title}` : `Expand ${title}`}
              className="inline-flex items-center gap-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-sky-100 dark:hover:bg-sky-900/50 px-3 py-1.5 text-xs font-bold text-slate-700 dark:text-slate-200 transition-colors"
            >
              <span>{isExpanded ? 'Hide Details' : 'Explore'}</span>
              {isExpanded ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* Always-visible friendly 1-line summary */}
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{summary}</p>
      </div>

      {/* Expandable Deep-Dive Content */}
      {isExpanded && (
        <div className="border-t border-slate-100 dark:border-slate-800 px-4 sm:px-5 py-4 space-y-4 bg-slate-50/40 dark:bg-slate-950/30 animate-fade-slide-up">
          {children}
        </div>
      )}
    </article>
  );
};
