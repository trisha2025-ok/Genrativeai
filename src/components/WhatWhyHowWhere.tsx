import React from 'react';

interface WhatWhyHowWhereProps {
  what: string;
  why: string;
  how: string[] | string;
  where: string;
}

export const WhatWhyHowWhere: React.FC<WhatWhyHowWhereProps> = ({
  what,
  why,
  how,
  where,
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
      <div className="rounded-xl border border-sky-200 dark:border-sky-800/70 bg-sky-50/50 dark:bg-sky-950/20 p-3.5">
        <div className="text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-300 mb-1">
          What is it?
        </div>
        <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">{what}</p>
      </div>

      <div className="rounded-xl border border-purple-200 dark:border-purple-800/70 bg-purple-50/50 dark:bg-purple-950/20 p-3.5">
        <div className="text-xs font-bold uppercase tracking-wider text-purple-700 dark:text-purple-300 mb-1">
          Why is it needed?
        </div>
        <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">{why}</p>
      </div>

      <div className="rounded-xl border border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/50 dark:bg-emerald-950/20 p-3.5">
        <div className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300 mb-1">
          How does it work?
        </div>
        {Array.isArray(how) ? (
          <ol className="list-decimal list-inside space-y-1 text-sm text-slate-700 dark:text-slate-200">
            {how.map((step, i) => (
              <li key={i} className="leading-relaxed">
                {step}
              </li>
            ))}
          </ol>
        ) : (
          <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">{how}</p>
        )}
      </div>

      <div className="rounded-xl border border-amber-200 dark:border-amber-800/70 bg-amber-50/50 dark:bg-amber-950/20 p-3.5">
        <div className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300 mb-1">
          Where is it used?
        </div>
        <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">{where}</p>
      </div>
    </div>
  );
};
