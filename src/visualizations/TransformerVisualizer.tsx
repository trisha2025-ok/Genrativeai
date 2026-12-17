import React from 'react';
import { usePlaygroundStore } from '../store/usePlaygroundStore';
import {
  computeTransformerState,
  TRANSFORMER_PRESETS,
  TRANSFORMER_STEPS,
} from '../simulations/transformerSimulation';
import { SimControlsBar } from '../components/SimControlsBar';

export const TransformerVisualizer: React.FC = () => {
  const step = usePlaygroundStore((s) => s.simulations.transformer.step);
  const sentenceId = usePlaygroundStore((s) => s.transformerSentenceId);
  const selectedTokenIdx = usePlaygroundStore((s) => s.transformerSelectedTokenIdx);
  const setSentence = usePlaygroundStore((s) => s.setTransformerSentence);
  const setTokenIdx = usePlaygroundStore((s) => s.setTransformerTokenIdx);

  const { preset, posVectors, causalAttention } = computeTransformerState(sentenceId);
  const activeIdx = Math.min(selectedTokenIdx, preset.tokens.length - 1);
  const weightsForActive = causalAttention[activeIdx] ?? [];
  const stepInfo = TRANSFORMER_STEPS[step] ?? TRANSFORMER_STEPS[0];

  return (
    <div className="space-y-5">
      {/* Sentence Selector */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4">
        <div>
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Example Input Sequence
          </div>
          <div className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
            "{preset.text}"
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {TRANSFORMER_PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setSentence(p.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold border transition-colors ${
                p.id === preset.id
                  ? 'bg-sky-600 text-white border-sky-600'
                  : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-600'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Stage Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        {/* Tokens + Embeddings + Attention SVG */}
        <div className="xl:col-span-8 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Tokens, Positional Vectors & Causal Self-Attention (Click any token!)
            </span>
            <span className="text-xs text-sky-700 dark:text-sky-300 font-medium">
              Query Token: "{preset.tokens[activeIdx]}"
            </span>
          </div>

          {/* Token Row */}
          <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
            {preset.tokens.map((tok, i) => {
              const weight = weightsForActive[i] ?? 0;
              const isQuery = i === activeIdx;
              return (
                <button
                  key={`${tok}-${i}`}
                  type="button"
                  onClick={() => setTokenIdx(i)}
                  className={`rounded-xl border-2 p-2 text-center transition-all ${
                    isQuery
                      ? 'border-sky-600 bg-sky-50 dark:bg-sky-950/50 ring-2 ring-sky-400'
                      : i <= activeIdx
                      ? 'border-purple-300 dark:border-purple-700 bg-purple-50/40 dark:bg-purple-950/20'
                      : 'border-slate-200 dark:border-slate-700 opacity-50'
                  }`}
                >
                  <div className="text-sm font-bold text-slate-900 dark:text-white truncate">
                    {tok}
                  </div>
                  {step >= 1 && (
                    <div className="text-[10px] font-mono text-slate-500 dark:text-slate-400 mt-0.5">
                      ID:{preset.tokenIds[i]}
                    </div>
                  )}
                  {step >= 2 && (
                    <div className="text-[10px] font-mono text-purple-700 dark:text-purple-300 mt-0.5">
                      [{posVectors[i][0]}, {posVectors[i][1]}…]
                    </div>
                  )}
                  {step >= 3 && (
                    <div className="mt-1.5">
                      <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                        <div
                          className="h-full bg-sky-600 dark:bg-sky-400"
                          style={{ width: `${Math.round(weight * 100)}%` }}
                        />
                      </div>
                      <div className="text-[10px] font-bold text-sky-700 dark:text-sky-300 mt-0.5">
                        {i <= activeIdx ? `${Math.round(weight * 100)}%` : 'Masked'}
                      </div>
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* SVG Attention Arcs */}
          <div className="rounded-lg bg-slate-50 dark:bg-slate-800/70 p-2 border border-slate-200 dark:border-slate-700">
            <svg viewBox="0 0 700 115" className="w-full h-auto" role="img" aria-label="Self-attention arcs">
              {preset.tokens.map((tok, i) => {
                const x = 50 + i * 95;
                const qx = 50 + activeIdx * 95;
                const w = weightsForActive[i] ?? 0;
                const midX = (x + qx) / 2;
                const arcHeight = 16 + Math.abs(activeIdx - i) * 12;
                return (
                  <g key={`arc-${i}`}>
                    {i <= activeIdx && (
                      <path
                        d={`M ${qx} 85 Q ${midX} ${85 - arcHeight} ${x} 85`}
                        fill="none"
                        stroke="#0284c7"
                        strokeOpacity={Math.max(0.15, w * 1.4)}
                        strokeWidth={Math.max(1.2, w * 10)}
                      />
                    )}
                    <circle
                      cx={x}
                      cy={88}
                      r={i === activeIdx ? 7 : 5}
                      fill={i === activeIdx ? '#0284c7' : i < activeIdx ? '#9333ea' : '#cbd5e1'}
                    />
                    <text x={x} y={107} textAnchor="middle" fontSize="11" fill="#475569">
                      {tok}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Next Token Probability Distribution */}
        <div className="xl:col-span-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 flex flex-col justify-between">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
              Next-Token Softmax Output
            </div>
            <div className="space-y-2.5">
              {preset.nextTokenCandidates.map((cand, idx) => (
                <div key={cand.token} className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="font-mono text-slate-800 dark:text-slate-100">
                      "{cand.token}"
                    </span>
                    <span className={idx === 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-500'}>
                      {(cand.prob * 100).toFixed(0)}%
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        idx === 0 ? 'bg-emerald-500' : 'bg-sky-500/70'
                      }`}
                      style={{
                        width: `${step >= 5 ? cand.prob * 100 : step >= 3 ? cand.prob * 65 : 12}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 p-3 text-xs text-emerald-900 dark:text-emerald-100">
            <strong>Predicted Completion:</strong> "{preset.text}{' '}
            <span className="underline font-bold">{preset.nextTokenCandidates[0].token}</span>"
          </div>
        </div>
      </div>

      <SimControlsBar
        vizId="transformer"
        stepTitle={stepInfo.title}
        stepExplanation={stepInfo.explanation}
        formulaLatex={String.raw`\text{Attention}(Q, K, V) = \text{softmax}\left(\frac{QK^T}{\sqrt{d_k}} + M\right)V`}
        formulaNote="Causal mask M sets future positions (j > i) to -∞ so decoder tokens cannot peek ahead."
        expandableDeepDive="Click earlier or later tokens in the sequence above! You will see how causal masking prevents token #3 from attending to token #6, while the final token attends across the entire context."
      />
    </div>
  );
};
