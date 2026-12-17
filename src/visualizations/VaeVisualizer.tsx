import React, { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { usePlaygroundStore } from '../store/usePlaygroundStore';
import {
  computeVaeMetrics,
  REFERENCE_VAE_INPUT,
  VAE_STEPS,
} from '../simulations/vaeSimulation';
import { SimControlsBar } from '../components/SimControlsBar';

function drawGridOnCanvas(
  canvas: HTMLCanvasElement | null,
  grid: number[][],
  accentHue: 'sky' | 'emerald'
) {
  if (!canvas) return;
  const ctx = canvas.getContext?.('2d');
  if (!ctx) return;

  const size = canvas.width;
  const cell = size / 8;
  ctx.clearRect(0, 0, size, size);

  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const v = grid[r][c];
      const lum = Math.round(15 + v * 75);
      ctx.fillStyle =
        accentHue === 'sky' ? `hsl(200, 85%, ${lum}%)` : `hsl(155, 75%, ${lum}%)`;
      ctx.fillRect(c * cell + 1, r * cell + 1, cell - 2, cell - 2);
    }
  }
}

export const VaeVisualizer: React.FC = () => {
  const step = usePlaygroundStore((s) => s.simulations.vae.step);
  const z1 = usePlaygroundStore((s) => s.vaeLatentZ1);
  const z2 = usePlaygroundStore((s) => s.vaeLatentZ2);
  const setVaeLatent = usePlaygroundStore((s) => s.setVaeLatent);

  const stepInfo = VAE_STEPS[step] ?? VAE_STEPS[0];
  const metrics = computeVaeMetrics(z1, z2);

  const inputCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const outputCanvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    drawGridOnCanvas(inputCanvasRef.current, REFERENCE_VAE_INPUT, 'sky');
    drawGridOnCanvas(outputCanvasRef.current, metrics.reconstructed, 'emerald');
  }, [metrics.reconstructed]);

  // Map [-1.5, 1.5] to SVG latent space coords [20, 140]
  const px = 80 + (z1 / 1.5) * 55;
  const py = 80 - (z2 / 1.5) * 55;

  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Interactive Encoder → Latent Space → Decoder Pipeline
          </span>
          <span className="text-xs font-mono text-emerald-700 dark:text-emerald-300">
            Recon Loss: {metrics.reconstructionLoss} | KL Loss: {metrics.klLoss} | Total: {metrics.totalLoss}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 items-center">
          {/* 1. Input Grid */}
          <div
            className={`rounded-xl border-2 p-3 text-center transition-all ${
              stepInfo.activeStage === 'input'
                ? 'border-sky-500 bg-sky-50/50 dark:bg-sky-950/30'
                : 'border-slate-200 dark:border-slate-700'
            }`}
          >
            <div className="text-xs font-bold mb-2">1. Input x (8×8)</div>
            <canvas
              ref={inputCanvasRef}
              width={128}
              height={128}
              className="mx-auto rounded-lg border border-slate-300 dark:border-slate-700"
            />
            <div className="text-[11px] text-slate-500 mt-1.5">Reference observation</div>
          </div>

          {/* 2. Encoder */}
          <div
            className={`rounded-xl border-2 p-3 transition-all ${
              stepInfo.activeStage === 'encoder'
                ? 'border-sky-500 bg-sky-50/60 dark:bg-sky-950/30'
                : 'border-slate-200 dark:border-slate-700'
            }`}
          >
            <div className="text-xs font-bold text-center mb-2">2. Encoder q(z|x)</div>
            <div className="space-y-1.5 text-xs font-mono bg-slate-50 dark:bg-slate-800 p-2.5 rounded-lg">
              <div>μ = [{metrics.mu[0].toFixed(2)}, {metrics.mu[1].toFixed(2)}]</div>
              <div>σ = [{metrics.sigma[0].toFixed(2)}, {metrics.sigma[1].toFixed(2)}]</div>
              <div className="text-sky-700 dark:text-sky-300">
                ε = [{metrics.epsilon[0]}, {metrics.epsilon[1]}]
              </div>
            </div>
            <div className="mt-2 flex items-center justify-center text-slate-400">
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>

          {/* 3. Latent Space Interactive SVG + Sliders */}
          <div
            className={`rounded-xl border-2 p-3 transition-all ${
              stepInfo.activeStage === 'latent'
                ? 'border-amber-500 bg-amber-50/50 dark:bg-amber-950/20'
                : 'border-slate-200 dark:border-slate-700'
            }`}
          >
            <div className="text-xs font-bold text-center mb-1">3. Latent Space (z₁, z₂)</div>
            <svg viewBox="0 0 160 160" className="w-32 h-32 mx-auto rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              <circle cx="80" cy="80" r="52" fill="none" stroke="#94a3b8" strokeDasharray="3 3" />
              <line x1="80" y1="8" x2="80" y2="152" stroke="#cbd5e1" strokeWidth="1" />
              <line x1="8" y1="80" x2="152" y2="80" stroke="#cbd5e1" strokeWidth="1" />
              <ellipse
                cx={px}
                cy={py}
                rx={16 * metrics.sigma[0]}
                ry={16 * metrics.sigma[1]}
                fill="rgba(245, 158, 11, 0.25)"
                stroke="#f59e0b"
              />
              <circle cx={px} cy={py} r="5" fill="#d97706" />
              <text x="8" y="15" fontSize="9" fill="#64748b">Ring ↔ Cross</text>
            </svg>
            <div className="mt-2 space-y-1.5">
              <label className="block text-[11px] font-medium">
                z₁ (Shape Blend): {z1.toFixed(2)}
                <input
                  type="range"
                  min={-1.5}
                  max={1.5}
                  step={0.05}
                  value={z1}
                  onChange={(e) => setVaeLatent(Number(e.target.value), z2)}
                  className="w-full accent-sky-600"
                />
              </label>
              <label className="block text-[11px] font-medium">
                z₂ (Scale / Spread): {z2.toFixed(2)}
                <input
                  type="range"
                  min={-1.5}
                  max={1.5}
                  step={0.05}
                  value={z2}
                  onChange={(e) => setVaeLatent(z1, Number(e.target.value))}
                  className="w-full accent-amber-600"
                />
              </label>
            </div>
          </div>

          {/* 4. Decoder */}
          <div
            className={`rounded-xl border-2 p-3 transition-all ${
              stepInfo.activeStage === 'decoder'
                ? 'border-purple-500 bg-purple-50/50 dark:bg-purple-950/20'
                : 'border-slate-200 dark:border-slate-700'
            }`}
          >
            <div className="text-xs font-bold text-center mb-2">4. Decoder p(x|z)</div>
            <div className="space-y-1.5 text-xs font-mono bg-slate-50 dark:bg-slate-800 p-2.5 rounded-lg">
              <div>z = μ + σ ⊙ ε</div>
              <div className="text-purple-700 dark:text-purple-300 font-bold">
                z = [{metrics.sampledZ[0].toFixed(2)}, {metrics.sampledZ[1].toFixed(2)}]
              </div>
              <div className="text-[11px] font-sans text-slate-500">
                Expands 2D code back to 64 pixel intensities
              </div>
            </div>
            <div className="mt-2 flex items-center justify-center text-slate-400">
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>

          {/* 5. Reconstructed Output */}
          <div
            className={`rounded-xl border-2 p-3 text-center transition-all ${
              stepInfo.activeStage === 'output'
                ? 'border-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/30'
                : 'border-slate-200 dark:border-slate-700'
            }`}
          >
            <div className="text-xs font-bold mb-2">5. Output x̂ (8×8)</div>
            <canvas
              ref={outputCanvasRef}
              width={128}
              height={128}
              className="mx-auto rounded-lg border border-slate-300 dark:border-slate-700"
            />
            <div className="text-[11px] text-slate-500 mt-1.5">
              Drag z₁/z₂ to morph smoothly!
            </div>
          </div>
        </div>
      </div>

      <SimControlsBar
        vizId="vae"
        stepTitle={stepInfo.title}
        stepExplanation={stepInfo.explanation}
        formulaLatex={String.raw`z = \mu + \sigma \odot \epsilon, \quad \mathcal{L}_{\text{VAE}} = \|x - \hat{x}\|^2 + \beta D_{\text{KL}}(q(z|x) \parallel \mathcal{N}(0, I))`}
        formulaNote="Reparameterization isolates randomness ε so gradients flow cleanly through μ and σ."
        expandableDeepDive="Try moving z₁ from -1.5 (ring) to +1.5 (cross): notice how intermediate coordinates produce smooth hybrid shapes instead of broken static, thanks to KL regularization!"
      />
    </div>
  );
};
