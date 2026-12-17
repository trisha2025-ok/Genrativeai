import React from 'react';
import {
  Activity,
  Box,
  Cpu,
  Database,
  Layers,
  MessageSquare,
  Terminal,
} from 'lucide-react';
import { VisualizerId } from '../types';
import { usePlaygroundStore } from '../store/usePlaygroundStore';
import { GanVisualizer } from '../visualizations/GanVisualizer';
import { VaeVisualizer } from '../visualizations/VaeVisualizer';
import { TransformerVisualizer } from '../visualizations/TransformerVisualizer';
import { DiffusionVisualizer } from '../visualizations/DiffusionVisualizer';
import { RagVisualizer } from '../visualizations/RagVisualizer';
import { PromptVisualizer } from '../visualizations/PromptVisualizer';
import { SamplingLab } from '../visualizations/SamplingLab';
import { EducationalNotice } from './EducationalNotice';

const VISUALIZER_TABS: {
  id: VisualizerId;
  label: string;
  subtitle: string;
  accent: string;
  icon: React.FC<{ className?: string }>;
}[] = [
  {
    id: 'gan',
    label: 'GAN Cycle',
    subtitle: 'Generator vs Discriminator',
    accent: 'from-sky-500 to-cyan-500',
    icon: Activity,
  },
  {
    id: 'vae',
    label: 'VAE Latent Space',
    subtitle: 'Encode -> μ,σ -> Decode',
    accent: 'from-amber-500 to-orange-500',
    icon: Box,
  },
  {
    id: 'transformer',
    label: 'Transformer',
    subtitle: 'Tokens & Self-Attention',
    accent: 'from-indigo-500 to-purple-500',
    icon: Cpu,
  },
  {
    id: 'diffusion',
    label: 'Diffusion',
    subtitle: 'Forward Noise & Denoise',
    accent: 'from-purple-500 to-pink-500',
    icon: Layers,
  },
  {
    id: 'rag',
    label: 'RAG Pipeline',
    subtitle: 'Cosine Search & Grounding',
    accent: 'from-emerald-500 to-teal-500',
    icon: Database,
  },
  {
    id: 'prompt',
    label: 'Prompt Engineering',
    subtitle: 'Components & Comparison',
    accent: 'from-blue-500 to-indigo-600',
    icon: MessageSquare,
  },
];

export const VisualLabSection: React.FC = () => {
  const activeViz = usePlaygroundStore((s) => s.activeVisualizer);
  const setActiveViz = usePlaygroundStore((s) => s.setActiveVisualizer);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 dark:bg-sky-950 text-sky-300 px-3 py-1 text-[11px] font-mono font-bold uppercase tracking-wider border border-sky-500/30">
            <Terminal className="w-3.5 h-3.5" />
            <span>Interactive Engineering Sandbox</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 dark:text-white">
            Interactive Visual Learning Lab
          </h2>
          <p className="text-slate-600 dark:text-slate-300 max-w-3xl">
            Step through internal Generative AI workflows manually or press Play to watch
            distributions, attention arcs, denoising grids, and cosine rankings update live.
          </p>
        </div>
      </div>

      <EducationalNotice />

      {/* Visualizer Selector Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {VISUALIZER_TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeViz === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveViz(tab.id)}
              className={`eng-card relative overflow-hidden rounded-xl border-2 p-3.5 text-left ${
                active
                  ? 'border-sky-500 bg-slate-900 text-white shadow-lg'
                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-sky-400'
              }`}
            >
              <div
                className={`w-8 h-8 rounded-lg bg-gradient-to-br ${tab.accent} text-white flex items-center justify-center mb-2 shadow-sm`}
              >
                <Icon className="w-4 h-4" />
              </div>
              <div
                className={`text-sm font-extrabold ${
                  active ? 'text-white' : 'text-slate-900 dark:text-white'
                }`}
              >
                {tab.label}
              </div>
              <div
                className={`text-[11px] mt-0.5 ${
                  active ? 'text-sky-200' : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                {tab.subtitle}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Visualizer */}
      <div
        key={activeViz}
        className="animate-fade-slide-up rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white/90 dark:bg-slate-900/70 p-4 sm:p-6 shadow-sm"
      >
        {activeViz === 'gan' && <GanVisualizer />}
        {activeViz === 'vae' && <VaeVisualizer />}
        {activeViz === 'transformer' && <TransformerVisualizer />}
        {activeViz === 'diffusion' && <DiffusionVisualizer />}
        {activeViz === 'rag' && <RagVisualizer />}
        {activeViz === 'prompt' && <PromptVisualizer />}
      </div>

      {/* Bonus Interactive Decoding Lab */}
      <SamplingLab />
    </div>
  );
};
