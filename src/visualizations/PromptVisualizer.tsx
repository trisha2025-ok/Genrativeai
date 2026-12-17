import React from 'react';
import { CheckSquare, Square, Sparkles } from 'lucide-react';
import { usePlaygroundStore } from '../store/usePlaygroundStore';
import {
  PROMPT_STEPS,
  PromptComponentsState,
  simulatePromptEngineering,
} from '../simulations/promptSimulation';
import { SimControlsBar } from '../components/SimControlsBar';

const COMPONENT_META: {
  key: keyof PromptComponentsState;
  label: string;
  desc: string;
}[] = [
  { key: 'role', label: 'Role / Persona', desc: 'Sets teaching voice & expertise level' },
  { key: 'context', label: 'Audience Context', desc: 'Clarifies learner background' },
  { key: 'constraints', label: 'Constraints', desc: 'Enforces word limits & plain English' },
  { key: 'fewShot', label: 'Few-Shot Example', desc: 'Demonstrates exact analogy pattern' },
  { key: 'format', label: 'Output Format', desc: 'Locks numbered 3-part structure' },
];

export const PromptVisualizer: React.FC = () => {
  const step = usePlaygroundStore((s) => s.simulations.prompt.step);
  const components = usePlaygroundStore((s) => s.promptComponents);
  const toggleComponent = usePlaygroundStore((s) => s.togglePromptComponent);
  const setAll = usePlaygroundStore((s) => s.setAllPromptComponents);

  const stepInfo = PROMPT_STEPS[step] ?? PROMPT_STEPS[0];
  const sim = simulatePromptEngineering(components);

  return (
    <div className="space-y-5">
      {/* Interactive Component Builder */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Toggle Prompt Engineering Building Blocks
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setAll(false)}
              className="rounded-md border border-slate-300 dark:border-slate-600 px-2.5 py-1 text-xs font-medium hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              Minimal Prompt
            </button>
            <button
              type="button"
              onClick={() => setAll(true)}
              className="rounded-md bg-sky-600 text-white px-2.5 py-1 text-xs font-semibold hover:bg-sky-700"
            >
              Enable All Best Practices
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
          {COMPONENT_META.map((item) => {
            const active = components[item.key];
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => toggleComponent(item.key)}
                className={`text-left rounded-xl border p-3 transition-all ${
                  active
                    ? 'border-sky-500 bg-sky-50/70 dark:bg-sky-950/40'
                    : 'border-slate-200 dark:border-slate-700 opacity-75 hover:opacity-100'
                }`}
              >
                <div className="flex items-center gap-1.5 font-bold text-xs text-slate-900 dark:text-white">
                  {active ? (
                    <CheckSquare className="w-4 h-4 text-sky-600 shrink-0" />
                  ) : (
                    <Square className="w-4 h-4 text-slate-400 shrink-0" />
                  )}
                  <span>{item.label}</span>
                </div>
                <div className="text-[11px] text-slate-600 dark:text-slate-400 mt-1">
                  {item.desc}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Assembled Prompt + Clarity Score + Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left: Assembled Prompt */}
        <div className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Assembled Structured Prompt
            </span>
            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-sky-100 dark:bg-sky-900 text-sky-800 dark:text-sky-200">
              Clarity Score: {sim.clarityScore}/100
            </span>
          </div>

          <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className={`h-full transition-all duration-300 ${
                sim.clarityScore >= 80
                  ? 'bg-emerald-500'
                  : sim.clarityScore >= 55
                  ? 'bg-sky-500'
                  : 'bg-amber-500'
              }`}
              style={{ width: `${sim.clarityScore}%` }}
            />
          </div>

          <div className="space-y-2">
            {sim.assembledParts.map((part) => (
              <div
                key={part.label}
                className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 p-2.5 text-xs"
              >
                <span className="inline-block font-bold uppercase text-[10px] tracking-wider text-sky-700 dark:text-sky-300 mb-0.5">
                  [{part.label}]
                </span>
                <div className="text-slate-800 dark:text-slate-200">{part.text}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Weak vs Improved Output Comparison */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/70 p-4 flex flex-col justify-between">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                Unstructured Prompt
              </div>
              <div className="font-mono text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded p-2 mb-3">
                "{sim.weakPrompt}"
              </div>
              <div className="text-xs font-semibold text-slate-500 mb-1">Typical Generic Output:</div>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {sim.weakOutput}
              </p>
            </div>
            <div className="mt-3 text-[11px] text-amber-700 dark:text-amber-300">
              Dense academic jargon, no analogy, no actionable prevention tips.
            </div>
          </div>

          <div
            className={`rounded-xl border-2 p-4 flex flex-col justify-between transition-all ${
              step >= 3
                ? 'border-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/20'
                : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900'
            }`}
          >
            <div>
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300 mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Engineered Output Preview</span>
              </div>
              <pre className="whitespace-pre-wrap font-sans text-sm text-slate-800 dark:text-slate-100 leading-relaxed">
                {sim.engineeredOutput}
              </pre>
            </div>
            <div className="mt-3 text-[11px] text-emerald-700 dark:text-emerald-300 font-medium">
              Steered by {sim.assembledParts.length} explicit prompt components (local rule-based demo).
            </div>
          </div>
        </div>
      </div>

      <SimControlsBar
        vizId="prompt"
        stepTitle={stepInfo.title}
        stepExplanation={stepInfo.explanation}
        formulaLatex={String.raw`P(y \mid x_{\text{role}}, x_{\text{ctx}}, x_{\text{task}}, x_{\text{fmt}}) \neq P(y \mid x_{\text{task}})`}
        formulaNote="Adding clear conditioning tokens narrows the model’s output distribution to the exact format and tone you want."
        expandableDeepDive="Try toggling every block off vs. on! Notice how Role and Context change vocabulary complexity, while Format and Constraints lock predictable structure."
      />
    </div>
  );
};
