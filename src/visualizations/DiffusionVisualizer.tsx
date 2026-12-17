import React, { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';
import { ArrowRight } from 'lucide-react';
import { usePlaygroundStore } from '../store/usePlaygroundStore';
import {
  DIFFUSION_STEPS,
  DiffusionTargetId,
  getDiffusionGridAtStep,
} from '../simulations/diffusionSimulation';
import { SimControlsBar } from '../components/SimControlsBar';

const TARGETS: { id: DiffusionTargetId; label: string; prompt: string }[] = [
  { id: 'mountain', label: 'Mountain & Sun', prompt: '"Minimalist sunlit mountain peaks"' },
  { id: 'digit', label: 'Digit "3"', prompt: '"Handwritten digit 3 on dark canvas"' },
  { id: 'waveform', label: 'Audio Wave', prompt: '"Clean acoustic amplitude envelope"' },
];

export const DiffusionVisualizer: React.FC = () => {
  const step = usePlaygroundStore((s) => s.simulations.diffusion.step);
  const targetId = usePlaygroundStore((s) => s.diffusionTargetId);
  const setTarget = usePlaygroundStore((s) => s.setDiffusionTarget);
  const theme = usePlaygroundStore((s) => s.theme);

  const stepInfo = DIFFUSION_STEPS[step] ?? DIFFUSION_STEPS[0];
  const currentGrid = getDiffusionGridAtStep(targetId, step);
  const cleanGrid = getDiffusionGridAtStep(targetId, 0);
  const pureNoiseGrid = getDiffusionGridAtStep(targetId, 3);

  const activeCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const cleanCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const noiseCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const scheduleCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const scheduleChartRef = useRef<Chart | null>(null);

  const paintGrid = (canvas: HTMLCanvasElement | null, grid: number[][], tint: 'sky' | 'amber' | 'emerald') => {
    if (!canvas) return;
    const ctx = canvas.getContext?.('2d');
    if (!ctx) return;
    const size = canvas.width;
    const cell = size / 16;
    ctx.clearRect(0, 0, size, size);
    for (let r = 0; r < 16; r++) {
      for (let c = 0; c < 16; c++) {
        const v = grid[r][c];
        const lum = Math.round(12 + v * 78);
        if (tint === 'sky') ctx.fillStyle = `hsl(202, 75%, ${lum}%)`;
        else if (tint === 'amber') ctx.fillStyle = `hsl(36, 70%, ${lum}%)`;
        else ctx.fillStyle = `hsl(158, 72%, ${lum}%)`;
        ctx.fillRect(c * cell, r * cell, cell, cell);
      }
    }
  };

  useEffect(() => {
    paintGrid(cleanCanvasRef.current, cleanGrid, 'sky');
    paintGrid(noiseCanvasRef.current, pureNoiseGrid, 'amber');
    paintGrid(
      activeCanvasRef.current,
      currentGrid,
      stepInfo.phase === 'forward' ? 'amber' : 'emerald'
    );
  }, [cleanGrid, pureNoiseGrid, currentGrid, stepInfo.phase]);

  useEffect(() => {
    const canvas = scheduleCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext?.('2d');
    if (!ctx) return;

    if (scheduleChartRef.current) {
      scheduleChartRef.current.destroy();
    }
    const isDark = theme === 'dark';

    scheduleChartRef.current = new Chart(ctx, {
      type: 'line',
      data: {
        labels: DIFFUSION_STEPS.map((s) => s.timestepLabel.split(' ')[0] + ' ' + s.timestepLabel.split(' ')[1]),
        datasets: [
          {
            label: 'Signal Retention √ᾱ_t',
            data: DIFFUSION_STEPS.map((s) => Number(Math.sqrt(s.alphaBar).toFixed(2))),
            borderColor: '#10b981',
            borderWidth: 2.5,
            tension: 0.25,
          },
          {
            label: 'Noise Level √(1 - ᾱ_t)',
            data: DIFFUSION_STEPS.map((s) => s.noiseLevel),
            borderColor: '#f59e0b',
            borderWidth: 2.5,
            borderDash: [5, 4],
            tension: 0.25,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: false,
        plugins: {
          legend: { labels: { color: isDark ? '#e2e8f0' : '#334155', font: { size: 11 } } },
        },
        scales: {
          x: { ticks: { color: isDark ? '#94a3b8' : '#64748b', font: { size: 10 } } },
          y: { min: 0, max: 1.05, ticks: { color: isDark ? '#94a3b8' : '#64748b' } },
        },
      },
    });

    return () => {
      scheduleChartRef.current?.destroy();
    };
  }, [theme]);

  const activeTarget = TARGETS.find((t) => t.id === targetId) ?? TARGETS[0];

  return (
    <div className="space-y-5">
      {/* Target selector */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4">
        <div>
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Text Conditioning Prompt
          </div>
          <div className="text-sm sm:text-base font-bold text-slate-900 dark:text-white mt-0.5">
            {activeTarget.prompt}
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {TARGETS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTarget(t.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold border ${
                t.id === targetId
                  ? 'bg-purple-600 text-white border-purple-600'
                  : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-600'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Visual Grids + Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Forward Noise Addition → Reverse Denoising (16×16 Canvas)
            </span>
            <span
              className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                stepInfo.phase === 'forward'
                  ? 'bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200'
                  : 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200'
              }`}
            >
              {stepInfo.phase === 'forward' ? 'Forward Diffusion (Training)' : 'Reverse Denoising (Inference)'}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-around gap-3">
            <div className="text-center">
              <div className="text-xs font-semibold mb-1.5">Clean Reference x₀</div>
              <canvas
                ref={cleanCanvasRef}
                width={112}
                height={112}
                className="rounded-lg border border-slate-300 dark:border-slate-700"
              />
            </div>

            <ArrowRight className="w-5 h-5 text-slate-400 shrink-0" />

            <div className="text-center">
              <div className="text-xs font-bold text-purple-700 dark:text-purple-300 mb-1.5">
                Current State: {stepInfo.timestepLabel}
              </div>
              <canvas
                ref={activeCanvasRef}
                width={160}
                height={160}
                className="rounded-xl border-2 border-purple-500 shadow-md"
              />
              <div className="text-[11px] font-mono text-slate-500 mt-1">
                ᾱ_t = {stepInfo.alphaBar.toFixed(2)} | Noise = {Math.round(stepInfo.noiseLevel * 100)}%
              </div>
            </div>

            <ArrowRight className="w-5 h-5 text-slate-400 shrink-0" />

            <div className="text-center">
              <div className="text-xs font-semibold mb-1.5">Pure Noise x_T</div>
              <canvas
                ref={noiseCanvasRef}
                width={112}
                height={112}
                className="rounded-lg border border-slate-300 dark:border-slate-700"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
            Noise Schedule (Signal vs Noise)
          </div>
          <div className="h-[220px]">
            <canvas ref={scheduleCanvasRef} />
          </div>
        </div>
      </div>

      <SimControlsBar
        vizId="diffusion"
        stepTitle={stepInfo.title}
        stepExplanation={stepInfo.explanation}
        formulaLatex={String.raw`x_t = \sqrt{\bar{\alpha}_t}\,x_0 + \sqrt{1 - \bar{\alpha}_t}\,\epsilon, \qquad \epsilon \sim \mathcal{N}(0, I)`}
        formulaNote="Training adds noise via this exact closed-form schedule; inference predicts and subtracts ε step by step."
        expandableDeepDive="In Stable Diffusion (Latent Diffusion), this exact denoising loop runs inside a compressed 64×64×4 VAE latent grid rather than full 512×512×3 pixels, making generation dramatically faster."
      />
    </div>
  );
};
