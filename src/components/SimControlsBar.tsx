import React, { useEffect, useState } from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  RotateCcw,
  ChevronDown,
  ChevronUp,
  Gauge,
} from 'lucide-react';
import { VisualizerId } from '../types';
import { usePlaygroundStore } from '../store/usePlaygroundStore';
import { MathFormula } from './MathFormula';

interface SimControlsBarProps {
  vizId: VisualizerId;
  stepTitle: string;
  stepExplanation: string;
  formulaLatex?: string;
  formulaNote?: string;
  expandableDeepDive?: string;
}

export const SimControlsBar: React.FC<SimControlsBarProps> = ({
  vizId,
  stepTitle,
  stepExplanation,
  formulaLatex,
  formulaNote,
  expandableDeepDive,
}) => {
  const sim = usePlaygroundStore((s) => s.simulations[vizId]);
  const togglePlaySim = usePlaygroundStore((s) => s.togglePlaySim);
  const stepForwardSim = usePlaygroundStore((s) => s.stepForwardSim);
  const stepBackwardSim = usePlaygroundStore((s) => s.stepBackwardSim);
  const resetSim = usePlaygroundStore((s) => s.resetSim);
  const setSimStep = usePlaygroundStore((s) => s.setSimStep);
  const setSimSpeed = usePlaygroundStore((s) => s.setSimSpeed);

  const [showFormula, setShowFormula] = useState(true);
  const [showDeepDive, setShowDeepDive] = useState(false);

  useEffect(() => {
    if (!sim.isPlaying) return;
    const intervalMs = Math.round(1800 / sim.speed);
    const timer = window.setInterval(() => {
      stepForwardSim(vizId);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [sim.isPlaying, sim.speed, vizId, stepForwardSim]);

  return (
    <div className="space-y-4">
      {/* Control Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-slate-900 text-slate-100 p-3.5 shadow-md">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => stepBackwardSim(vizId)}
            disabled={sim.step === 0}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-sm font-semibold text-slate-200 hover:bg-slate-700 disabled:opacity-40 transition-colors"
            aria-label="Step Backward"
          >
            <SkipBack className="w-4 h-4" />
            <span>Back</span>
          </button>

          <button
            type="button"
            onClick={() => togglePlaySim(vizId)}
            className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-1.5 text-sm font-bold text-white shadow-sm transition-all ${
              sim.isPlaying
                ? 'bg-amber-500 hover:bg-amber-600'
                : 'bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500'
            }`}
            aria-label={sim.isPlaying ? 'Pause' : 'Play'}
          >
            {sim.isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span>{sim.isPlaying ? 'Pause' : 'Play'}</span>
          </button>

          <button
            type="button"
            onClick={() => stepForwardSim(vizId)}
            disabled={sim.step >= sim.maxSteps}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-sm font-semibold text-slate-200 hover:bg-slate-700 disabled:opacity-40 transition-colors"
            aria-label="Step Forward"
          >
            <span>Next</span>
            <SkipForward className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => resetSim(vizId)}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-sm font-semibold text-slate-200 hover:bg-slate-700 transition-colors"
            aria-label="Reset"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          {/* Status badge */}
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-mono font-bold ${
              sim.isPlaying
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                : 'bg-slate-800 text-slate-300 border border-slate-700'
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                sim.isPlaying ? 'bg-emerald-400 animate-ping' : 'bg-sky-400'
              }`}
            />
            {sim.isPlaying ? 'RUNNING' : 'STEPPING'}
          </span>

          {/* Step dots */}
          <div className="flex items-center gap-1.5" aria-label="Simulation stage progress">
            {Array.from({ length: sim.maxSteps + 1 }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setSimStep(vizId, idx)}
                className={`h-2.5 rounded-full transition-all ${
                  idx === sim.step
                    ? 'w-7 bg-sky-400'
                    : idx < sim.step
                    ? 'w-2.5 bg-emerald-400'
                    : 'w-2.5 bg-slate-600 hover:bg-slate-500'
                }`}
                title={`Jump to stage ${idx + 1}`}
              />
            ))}
            <span className="ml-2 text-xs font-mono font-bold text-sky-300">
              Stage {sim.step + 1}/{sim.maxSteps + 1}
            </span>
          </div>

          {/* Speed selector */}
          <div className="flex items-center gap-1.5">
            <Gauge className="w-4 h-4 text-slate-400" />
            <label htmlFor={`speed-${vizId}`} className="text-xs font-medium text-slate-300">
              Speed:
            </label>
            <select
              id={`speed-${vizId}`}
              value={sim.speed}
              onChange={(e) => setSimSpeed(vizId, Number(e.target.value))}
              className="rounded-md border border-slate-600 bg-slate-800 px-2 py-1 text-xs font-mono font-bold text-white"
            >
              <option value={0.5}>0.5x</option>
              <option value={1}>1x</option>
              <option value={1.5}>1.5x</option>
              <option value={2}>2x</option>
            </select>
          </div>
        </div>
      </div>

      {/* Step Explanation Box */}
      <div className="rounded-xl border-2 border-sky-200 dark:border-sky-800/80 bg-gradient-to-br from-sky-50/80 to-white dark:from-sky-950/30 dark:to-slate-900 p-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h4 className="text-base font-extrabold text-sky-950 dark:text-sky-100">
              {stepTitle}
            </h4>
            <p className="mt-1 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {stepExplanation}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {formulaLatex && (
              <button
                type="button"
                onClick={() => setShowFormula((v) => !v)}
                className="inline-flex items-center gap-1 rounded-md border border-sky-300 dark:border-sky-700 bg-white dark:bg-slate-900 px-2.5 py-1 text-xs font-bold text-sky-800 dark:text-sky-200"
              >
                <span>{showFormula ? 'Hide Formula' : 'Show Formula'}</span>
                {showFormula ? (
                  <ChevronUp className="w-3.5 h-3.5" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5" />
                )}
              </button>
            )}
            {expandableDeepDive && (
              <button
                type="button"
                onClick={() => setShowDeepDive((v) => !v)}
                className="inline-flex items-center gap-1 rounded-md border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-2.5 py-1 text-xs font-bold text-slate-700 dark:text-slate-200"
              >
                <span>{showDeepDive ? 'Less Detail' : 'Why This Matters'}</span>
                {showDeepDive ? (
                  <ChevronUp className="w-3.5 h-3.5" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5" />
                )}
              </button>
            )}
          </div>
        </div>

        {formulaLatex && showFormula && (
          <div className="mt-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 p-3">
            <MathFormula latex={formulaLatex} />
            {formulaNote && (
              <p className="text-xs text-slate-600 dark:text-slate-400 text-center mt-1">
                {formulaNote}
              </p>
            )}
          </div>
        )}

        {expandableDeepDive && showDeepDive && (
          <div className="mt-3 rounded-lg border border-amber-200 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/30 p-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
            {expandableDeepDive}
          </div>
        )}
      </div>
    </div>
  );
};
