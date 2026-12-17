import React, { useState } from 'react';
import { Sliders } from 'lucide-react';
import { applySamplingFilters } from '../simulations/mathEngine';
import { MathFormula } from '../components/MathFormula';

const SAMPLE_LOGITS = [
  { token: 'mat', logit: 4.1 },
  { token: 'rug', logit: 3.4 },
  { token: 'sofa', logit: 2.8 },
  { token: 'bed', logit: 2.0 },
  { token: 'floor', logit: 1.1 },
  { token: 'roof', logit: -0.2 },
];

export const SamplingLab: React.FC = () => {
  const [temperature, setTemperature] = useState(0.8);
  const [topK, setTopK] = useState(4);
  const [topP, setTopP] = useState(0.9);

  const results = applySamplingFilters(SAMPLE_LOGITS, temperature, topK, topP);

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Sliders className="w-5 h-5 text-purple-600 dark:text-purple-400" />
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            Interactive Decoding Lab: Temperature, Top-K & Top-P
          </h3>
        </div>
        <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
          Prompt: "The cat slept on the warm ___"
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-50 dark:bg-slate-800/60 p-4 rounded-xl">
        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
          Temperature (T): <span className="font-mono text-sky-600">{temperature.toFixed(2)}</span>
          <input
            type="range"
            min={0.1}
            max={2.0}
            step={0.05}
            value={temperature}
            onChange={(e) => setTemperature(Number(e.target.value))}
            className="w-full mt-1.5 accent-sky-600"
          />
          <span className="block text-[11px] font-normal text-slate-500 mt-0.5">
            Lower = focused/predictable; Higher = creative/flat
          </span>
        </label>

        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
          Top-K Cutoff: <span className="font-mono text-purple-600">{topK}</span>
          <input
            type="range"
            min={1}
            max={6}
            step={1}
            value={topK}
            onChange={(e) => setTopK(Number(e.target.value))}
            className="w-full mt-1.5 accent-purple-600"
          />
          <span className="block text-[11px] font-normal text-slate-500 mt-0.5">
            Keeps at most K top-ranked candidate tokens
          </span>
        </label>

        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
          Top-P (Nucleus): <span className="font-mono text-emerald-600">{topP.toFixed(2)}</span>
          <input
            type="range"
            min={0.3}
            max={1.0}
            step={0.05}
            value={topP}
            onChange={(e) => setTopP(Number(e.target.value))}
            className="w-full mt-1.5 accent-emerald-600"
          />
          <span className="block text-[11px] font-normal text-slate-500 mt-0.5">
            Dynamic cutoff reaching cumulative probability P
          </span>
        </label>
      </div>

      <div className="space-y-2.5">
        {results.map((item) => (
          <div key={item.token} className="grid grid-cols-12 items-center gap-3 text-xs">
            <div className="col-span-3 sm:col-span-2 font-mono font-bold text-slate-800 dark:text-slate-100">
              "{item.token}"
              <span className="ml-1 text-[10px] font-normal text-slate-400">
                (z={item.logit.toFixed(1)})
              </span>
            </div>
            <div className="col-span-6 sm:col-span-8 h-4 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-200 ${
                  item.kept ? 'bg-sky-600 dark:bg-sky-400' : 'bg-slate-300 dark:bg-slate-600'
                }`}
                style={{ width: `${Math.round(item.prob * 100)}%` }}
              />
            </div>
            <div className="col-span-3 sm:col-span-2 text-right font-mono font-semibold">
              {item.kept ? (
                <span className="text-emerald-700 dark:text-emerald-400">
                  {(item.prob * 100).toFixed(1)}%
                </span>
              ) : (
                <span className="text-rose-500 line-through">Filtered</span>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 p-3">
        <MathFormula latex={String.raw`P_i = \frac{\exp(z_i / T)}{\sum_j \exp(z_j / T)} \quad \text{then filter by Top-K and Top-P nucleus}`} />
      </div>
    </div>
  );
};
