import React from 'react';
import { Info } from 'lucide-react';

interface EducationalNoticeProps {
  compact?: boolean;
}

export const EducationalNotice: React.FC<EducationalNoticeProps> = ({ compact = false }) => {
  return (
    <div
      className={`rounded-xl border border-amber-300/80 dark:border-amber-700/70 bg-amber-50/80 dark:bg-amber-950/30 ${
        compact ? 'px-3 py-2 text-xs' : 'p-3.5 text-sm'
      } flex items-start gap-2.5 text-amber-950 dark:text-amber-100`}
    >
      <Info className="w-4 h-4 mt-0.5 shrink-0 text-amber-600 dark:text-amber-400" />
      <p className="leading-snug">
        <strong>Educational Simulation Notice:</strong> All interactive demonstrations in this
        playground run 100% locally in your browser using deterministic math and pre-modeled toy
        examples (zero external APIs or live LLM weights) to make internal model mechanics easy to
        inspect step by step.
      </p>
    </div>
  );
};
