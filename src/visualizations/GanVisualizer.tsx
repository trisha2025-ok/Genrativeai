import React, { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';
import { usePlaygroundStore } from '../store/usePlaygroundStore';
import {
  GAN_STEPS,
  generatorDistributionPdf,
  realDistributionPdf,
} from '../simulations/ganSimulation';
import { SimControlsBar } from '../components/SimControlsBar';

export const GanVisualizer: React.FC = () => {
  const step = usePlaygroundStore((s) => s.simulations.gan.step);
  const theme = usePlaygroundStore((s) => s.theme);
  const stepData = GAN_STEPS[step] ?? GAN_STEPS[0];

  const distCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const lossCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const lossChartRef = useRef<Chart | null>(null);

  // Hand-written Canvas distribution renderer
  useEffect(() => {
    const canvas = distCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext?.('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const isDark = theme === 'dark';
    ctx.fillStyle = isDark ? '#0f172a' : '#ffffff';
    ctx.fillRect(0, 0, w, h);

    // Subtle grid
    ctx.strokeStyle = isDark ? '#1e293b' : '#e2e8f0';
    ctx.lineWidth = 1;
    for (let gx = 40; gx < w; gx += 60) {
      ctx.beginPath();
      ctx.moveTo(gx, 16);
      ctx.lineTo(gx, h - 28);
      ctx.stroke();
    }
    for (let gy = 20; gy < h - 28; gy += 35) {
      ctx.beginPath();
      ctx.moveTo(20, gy);
      ctx.lineTo(w - 16, gy);
      ctx.stroke();
    }

    // X-axis
    ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
    ctx.beginPath();
    ctx.moveTo(20, h - 28);
    ctx.lineTo(w - 16, h - 28);
    ctx.stroke();

    const mapX = (xVal: number) => 24 + ((xVal + 2.2) / 4.4) * (w - 48);
    const mapY = (pdfVal: number) => h - 30 - Math.min(1, pdfVal / 0.95) * (h - 56);

    // Draw Real Distribution p_data(x)
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let i = 0; i <= 120; i++) {
      const xv = -2.2 + (i / 120) * 4.4;
      const yv = realDistributionPdf(xv);
      if (i === 0) ctx.moveTo(mapX(xv), mapY(yv));
      else ctx.lineTo(mapX(xv), mapY(yv));
    }
    ctx.stroke();

    // Draw Generator Distribution p_g(x)
    ctx.strokeStyle = '#0ea5e9';
    ctx.lineWidth = 3;
    ctx.setLineDash([7, 4]);
    ctx.beginPath();
    for (let i = 0; i <= 120; i++) {
      const xv = -2.2 + (i / 120) * 4.4;
      const yv = generatorDistributionPdf(xv, stepData);
      if (i === 0) ctx.moveTo(mapX(xv), mapY(yv));
      else ctx.lineTo(mapX(xv), mapY(yv));
    }
    ctx.stroke();
    ctx.setLineDash([]);

    // Sample dots for generated points
    const sampleXs = [-1.4, -0.75, -0.35, 0.1, 0.55, 0.85, 1.25].map(
      (v) => v * (1 - stepData.step / 8) + (v > 0 ? 0.65 : -0.6) * (stepData.step / 8)
    );
    sampleXs.forEach((sx) => {
      const py = mapY(generatorDistributionPdf(sx, stepData));
      ctx.fillStyle = '#0ea5e9';
      ctx.beginPath();
      ctx.arc(mapX(sx), py, 4.5, 0, Math.PI * 2);
      ctx.fill();
    });

    // Labels
    ctx.fillStyle = isDark ? '#e2e8f0' : '#334155';
    ctx.font = 'bold 12px system-ui, sans-serif';
    ctx.fillText('Real Data p_data(x)', 26, 22);
    ctx.fillStyle = '#10b981';
    ctx.fillRect(150, 14, 18, 3);

    ctx.fillStyle = isDark ? '#e2e8f0' : '#334155';
    ctx.fillText('Generator p_g(x)', 185, 22);
    ctx.fillStyle = '#0ea5e9';
    ctx.fillRect(292, 14, 18, 3);

    ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
    ctx.font = '11px system-ui, sans-serif';
    ctx.fillText(`Epoch ${stepData.epoch} • D(x)=${stepData.dRealScore.toFixed(2)} vs D(G(z))=${stepData.dFakeScore.toFixed(2)}`, 26, h - 8);
  }, [stepData, theme]);

  // Chart.js G vs D Loss trajectory
  useEffect(() => {
    const canvas = lossCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext?.('2d');
    if (!ctx) return;

    if (lossChartRef.current) {
      lossChartRef.current.destroy();
    }

    const visibleSteps = GAN_STEPS.slice(0, step + 1);
    const isDark = theme === 'dark';

    lossChartRef.current = new Chart(ctx, {
      type: 'line',
      data: {
        labels: visibleSteps.map((s) => `Ep ${s.epoch}`),
        datasets: [
          {
            label: 'Generator Loss',
            data: visibleSteps.map((s) => s.gLoss),
            borderColor: '#0ea5e9',
            backgroundColor: 'rgba(14, 165, 233, 0.15)',
            tension: 0.3,
            borderWidth: 2.5,
          },
          {
            label: 'Discriminator Loss',
            data: visibleSteps.map((s) => s.dLoss),
            borderColor: '#a855f7',
            backgroundColor: 'rgba(168, 85, 247, 0.15)',
            tension: 0.3,
            borderWidth: 2.5,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: false,
        plugins: {
          legend: {
            labels: { color: isDark ? '#e2e8f0' : '#334155', font: { size: 11 } },
          },
        },
        scales: {
          x: { ticks: { color: isDark ? '#94a3b8' : '#64748b' } },
          y: {
            min: 0,
            max: 3,
            ticks: { color: isDark ? '#94a3b8' : '#64748b' },
          },
        },
      },
    });

    return () => {
      lossChartRef.current?.destroy();
    };
  }, [step, theme]);

  return (
    <div className="space-y-5">
      {/* Interactive SVG Adversarial Cycle Diagram */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4">
        <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
          Adversarial Training Cycle (Interactive Architecture SVG)
        </div>
        <svg viewBox="0 0 760 200" className="w-full h-auto" role="img" aria-label="GAN adversarial cycle">
          <defs>
            <marker id="gan-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b" />
            </marker>
            <marker id="gan-arrow-active" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#0ea5e9" />
            </marker>
          </defs>

          {/* Latent Noise Box */}
          <rect
            x="16"
            y="60"
            width="120"
            height="68"
            rx="12"
            fill={stepData.activeStage === 'noise' ? '#e0f2fe' : '#f1f5f9'}
            stroke={stepData.activeStage === 'noise' ? '#0284c7' : '#94a3b8'}
            strokeWidth={stepData.activeStage === 'noise' ? 3 : 1.5}
          />
          <text x="76" y="88" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">
            Latent Noise z
          </text>
          <text x="76" y="108" textAnchor="middle" fontSize="11" fill="#475569">
            z ~ N(0, I)
          </text>

          {/* Arrow z -> G */}
          <line x1="136" y1="94" x2="176" y2="94" stroke="#0ea5e9" strokeWidth="2.5" markerEnd="url(#gan-arrow-active)" />

          {/* Generator Box */}
          <rect
            x="180"
            y="52"
            width="150"
            height="84"
            rx="12"
            fill={stepData.activeStage === 'generator' || stepData.activeStage === 'update' ? '#e0f2fe' : '#f8fafc'}
            stroke={stepData.activeStage === 'generator' || stepData.activeStage === 'update' ? '#0284c7' : '#64748b'}
            strokeWidth={stepData.activeStage === 'generator' || stepData.activeStage === 'update' ? 3 : 1.5}
          />
          <text x="255" y="82" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0369a1">
            Generator (G)
          </text>
          <text x="255" y="102" textAnchor="middle" fontSize="11" fill="#334155">
            Synthesizes G(z)
          </text>
          <text x="255" y="120" textAnchor="middle" fontSize="11" fontWeight="600" fill="#0284c7">
            G Loss: {stepData.gLoss.toFixed(2)}
          </text>

          {/* Real Data Box */}
          <rect x="200" y="148" width="110" height="44" rx="10" fill="#ecfdf5" stroke="#10b981" strokeWidth="2" />
          <text x="255" y="168" textAnchor="middle" fontSize="12" fontWeight="700" fill="#065f46">
            Real Data x
          </text>
          <text x="255" y="183" textAnchor="middle" fontSize="10" fill="#047857">
            Training Set
          </text>

          {/* Arrows to Discriminator */}
          <line x1="330" y1="94" x2="392" y2="94" stroke="#64748b" strokeWidth="2.5" markerEnd="url(#gan-arrow)" />
          <path d="M 310 170 L 365 170 L 365 118 L 392 118" fill="none" stroke="#10b981" strokeWidth="2.5" markerEnd="url(#gan-arrow)" />

          {/* Discriminator Box */}
          <rect
            x="396"
            y="52"
            width="165"
            height="88"
            rx="12"
            fill={stepData.activeStage === 'discriminator' ? '#f3e8ff' : '#f8fafc'}
            stroke={stepData.activeStage === 'discriminator' ? '#9333ea' : '#64748b'}
            strokeWidth={stepData.activeStage === 'discriminator' ? 3 : 1.5}
          />
          <text x="478" y="80" textAnchor="middle" fontSize="14" fontWeight="700" fill="#6b21a8">
            Discriminator (D)
          </text>
          <text x="478" y="100" textAnchor="middle" fontSize="11" fill="#334155">
            D(x) = {stepData.dRealScore.toFixed(2)} (Real)
          </text>
          <text x="478" y="117" textAnchor="middle" fontSize="11" fill="#334155">
            D(G(z)) = {stepData.dFakeScore.toFixed(2)} (Fake)
          </text>
          <text x="478" y="133" textAnchor="middle" fontSize="10" fontWeight="600" fill="#7e22ce">
            D Loss: {stepData.dLoss.toFixed(2)}
          </text>

          {/* Arrow D -> Verdict */}
          <line x1="561" y1="96" x2="604" y2="96" stroke="#64748b" strokeWidth="2.5" markerEnd="url(#gan-arrow)" />

          {/* Verdict / Equilibrium Box */}
          <rect
            x="608"
            y="56"
            width="136"
            height="78"
            rx="12"
            fill={stepData.activeStage === 'equilibrium' ? '#dcfce7' : '#fef3c7'}
            stroke={stepData.activeStage === 'equilibrium' ? '#16a34a' : '#d97706'}
            strokeWidth="2"
          />
          <text x="676" y="84" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">
            {stepData.activeStage === 'equilibrium' ? 'Equilibrium!' : 'Minimax Loss'}
          </text>
          <text x="676" y="103" textAnchor="middle" fontSize="11" fill="#334155">
            {stepData.activeStage === 'equilibrium' ? 'D ≈ 0.50 (Cannot tell)' : 'Compute Gradients'}
          </text>
          <text x="676" y="120" textAnchor="middle" fontSize="10" fill="#475569">
            Epoch {stepData.epoch}
          </text>

          {/* Feedback Arc back to G */}
          <path
            d="M 676 56 C 676 14, 255 14, 255 48"
            fill="none"
            stroke={stepData.activeStage === 'loss' || stepData.activeStage === 'update' ? '#0284c7' : '#94a3b8'}
            strokeWidth="2.2"
            strokeDasharray="6 4"
            markerEnd="url(#gan-arrow-active)"
          />
          <text x="465" y="18" textAnchor="middle" fontSize="11" fontWeight="600" fill="#0284c7">
            Gradient Feedback: Push G(z) closer to Real Distribution
          </text>
        </svg>
      </div>

      {/* Canvas Distribution & Chart.js Loss Plot */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
            Learned Distribution vs Real Target (Canvas)
          </div>
          <canvas
            ref={distCanvasRef}
            width={480}
            height={220}
            className="w-full h-auto rounded-lg border border-slate-100 dark:border-slate-800"
          />
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
            Generator & Discriminator Loss Curve
          </div>
          <div className="h-[220px]">
            <canvas ref={lossCanvasRef} />
          </div>
        </div>
      </div>

      <SimControlsBar
        vizId="gan"
        stepTitle={stepData.title}
        stepExplanation={stepData.explanation}
        formulaLatex={String.raw`\min_G \max_D V(D, G) = \mathbb{E}_{x}[\log D(x)] + \mathbb{E}_{z}[\log(1 - D(G(z)))]`}
        formulaNote="Discriminator maximizes classification accuracy; Generator minimizes D’s ability to spot fakes."
        expandableDeepDive="Notice how Discriminator loss actually rises slightly near equilibrium (approaching 2·ln(2) ≈ 1.386) because synthetic samples look so realistic that D can only guess 50/50!"
      />
    </div>
  );
};
