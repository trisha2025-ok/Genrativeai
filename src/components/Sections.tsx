import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Cpu,
  ExternalLink,
  HelpCircle,
  Layers,
  Maximize2,
  Minimize2,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { usePlaygroundStore } from '../store/usePlaygroundStore';
import { FUNDAMENTALS_TOPICS } from '../concepts/fundamentalsData';
import { GENAI_TYPES_DATA } from '../concepts/typesData';
import { ARCHITECTURES_DATA } from '../architectures/architecturesData';
import { METHODS_DATA } from '../methods/methodsData';
import { TOOLS_DATA } from '../datasets/toolsData';
import { SPECIAL_TOPICS_DATA } from '../special-topics/specialTopicsData';
import { MATH_TOPICS } from '../concepts/mathData';
import {
  COMPARISON_TABLES,
  FAQ_ITEMS,
  REVISION_GLOSSARY,
} from '../datasets/comparisonData';
import { WhatWhyHowWhere } from './WhatWhyHowWhere';
import { FlowDiagram } from './FlowDiagram';
import { MathFormula } from './MathFormula';
import { EducationalNotice } from './EducationalNotice';
import { HeroNeuralCanvas } from './HeroNeuralCanvas';
import { TopicCard } from './TopicCard';
import { QuickQuizCard } from './QuickQuizCard';
import { SamplingLab } from '../visualizations/SamplingLab';
import { SectionId, ToolKind, VisualizerId } from '../types';

function matchesSearch(query: string, ...fields: (string | string[] | undefined)[]): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return fields.some((f) => {
    if (!f) return false;
    if (Array.isArray(f)) return f.some((item) => item.toLowerCase().includes(q));
    return f.toLowerCase().includes(q);
  });
}

function useExpandableCards(defaultOpenId?: string) {
  const [openIds, setOpenIds] = useState<string[]>(defaultOpenId ? [defaultOpenId] : []);

  const isOpen = (id: string, hasSearch: boolean) => hasSearch || openIds.includes(id);

  const toggle = (id: string) =>
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );

  const expandAll = (ids: string[]) => setOpenIds(ids);
  const collapseAll = () => setOpenIds([]);

  return { isOpen, toggle, expandAll, collapseAll };
}

interface ExpandControlsProps {
  visibleCount: number;
  totalCount: number;
  onExpandAll: () => void;
  onCollapseAll: () => void;
}

const ExpandControlsBar: React.FC<ExpandControlsProps> = ({
  visibleCount,
  totalCount,
  onExpandAll,
  onCollapseAll,
}) => (
  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-900/80 px-3.5 py-2 text-xs">
    <span className="font-medium text-slate-600 dark:text-slate-300">
      Showing <strong>{visibleCount}</strong> of {totalCount} topics — click any card to explore
      step-by-step
    </span>
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={onExpandAll}
        className="inline-flex items-center gap-1 rounded-md border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 px-2.5 py-1 font-bold text-slate-700 dark:text-slate-200 hover:border-sky-400"
      >
        <Maximize2 className="w-3 h-3" />
        <span>Expand All</span>
      </button>
      <button
        type="button"
        onClick={onCollapseAll}
        className="inline-flex items-center gap-1 rounded-md border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 px-2.5 py-1 font-bold text-slate-700 dark:text-slate-200 hover:border-sky-400"
      >
        <Minimize2 className="w-3 h-3" />
        <span>Collapse All</span>
      </button>
    </div>
  </div>
);

export const OverviewSection: React.FC = () => {
  const setActiveSection = usePlaygroundStore((s) => s.setActiveSection);
  const setActiveVisualizer = usePlaygroundStore((s) => s.setActiveVisualizer);

  const launchViz = (viz: VisualizerId) => {
    setActiveVisualizer(viz);
    setActiveSection('visual-lab');
  };

  const guidedTracks: {
    level: string;
    title: string;
    desc: string;
    targetSection: SectionId;
    cta: string;
    pillClass: string;
  }[] = [
    {
      level: 'TRACK 01 • BEGINNER',
      title: 'Start from Zero',
      desc: 'Understand AI vs ML vs DL vs GenAI, Foundation Models, and how LLMs predict tokens.',
      targetSection: 'fundamentals',
      cta: 'Go to Fundamentals',
      pillClass: 'bg-sky-100 text-sky-800 dark:bg-sky-900/60 dark:text-sky-200',
    },
    {
      level: 'TRACK 02 • VISUAL LEARNER',
      title: 'Play with Models Live',
      desc: 'Watch GANs compete, tweak VAE latent sliders, click Transformer attention, and denoise Diffusion.',
      targetSection: 'visual-lab',
      cta: 'Open Visual Lab',
      pillClass: 'bg-purple-100 text-purple-800 dark:bg-purple-900/60 dark:text-purple-200',
    },
    {
      level: 'TRACK 03 • BUILDER',
      title: 'Prompting, RAG & LoRA',
      desc: 'Master the 24 real-world engineering techniques used in campus projects and internships.',
      targetSection: 'methods',
      cta: 'Explore Methods',
      pillClass: 'bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-200',
    },
    {
      level: 'TRACK 04 • EXAM & VIVA',
      title: 'Revise & Test Yourself',
      desc: 'Review 9 comparison tables, 13 worked math proofs, and take the quick self-check quiz.',
      targetSection: 'comparisons',
      cta: 'Take Quick Quiz',
      pillClass: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Bold Engineering Command-Center Hero */}
      <div className="relative overflow-hidden rounded-3xl border-2 border-slate-800 bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 p-6 sm:p-10 shadow-xl text-white">
        <HeroNeuralCanvas />

        <div className="relative z-10 pointer-events-none">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="inline-flex items-center gap-2 rounded-full bg-sky-500/20 border border-sky-400/40 px-3.5 py-1 text-xs font-mono font-bold text-sky-300">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>B.TECH / CS & AI ENGINEERING EDITION</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 px-3 py-1 text-xs font-mono font-bold text-emerald-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>100% OFFLINE • ZERO API</span>
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            <span className="bg-gradient-to-r from-white via-sky-200 to-amber-200 bg-clip-text text-transparent">
              Generative AI & Special Purpose (SP) Playground
            </span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed">
            Learn how Generative AI works internally in plain English—from Artificial Intelligence
            basics, GANs, VAEs, Transformers, and Diffusion models to Prompt Engineering, RAG, LoRA,
            worked math proofs, and Special Purpose domain systems.
          </p>

          <div className="mt-6 flex flex-wrap gap-3 pointer-events-auto">
            <button
              type="button"
              onClick={() => setActiveSection('visual-lab')}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 px-6 py-3 text-sm font-extrabold text-white shadow-lg shadow-sky-500/25 transition-all hover:-translate-y-0.5"
            >
              <span>Open Interactive Visual Lab</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setActiveSection('fundamentals')}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-600 bg-slate-900/80 hover:bg-slate-800 px-5 py-3 text-sm font-bold text-slate-100 transition-all hover:-translate-y-0.5"
            >
              <BookOpen className="w-4 h-4 text-sky-400" />
              <span>Start with Fundamentals</span>
            </button>
          </div>

          {/* Engineering Telemetry Strip */}
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-slate-800/80">
            {[
              { value: '06', label: 'Interactive Model Labs', tone: 'text-sky-400' },
              { value: '24', label: 'Core GenAI Techniques', tone: 'text-indigo-300' },
              { value: '20', label: 'Special Purpose Domains', tone: 'text-emerald-400' },
              { value: '13', label: 'Worked Math Derivations', tone: 'text-amber-400' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl bg-slate-900/75 border border-slate-800 px-3.5 py-2.5 backdrop-blur-sm"
              >
                <div className={`text-2xl font-mono font-black ${stat.tone}`}>{stat.value}</div>
                <div className="text-xs font-medium text-slate-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Friendly Guided Learning Paths */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <Compass className="w-5 h-5 text-sky-600" />
            <span>Pick Your Learning Track</span>
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            New to GenAI or prepping for exams? Jump straight in.
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {guidedTracks.map((track) => (
            <button
              key={track.title}
              type="button"
              onClick={() => setActiveSection(track.targetSection)}
              className="eng-card text-left rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 flex flex-col justify-between gap-3 group"
            >
              <div className="space-y-2">
                <span className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-mono font-bold ${track.pillClass}`}>
                  {track.level}
                </span>
                <div className="font-extrabold text-base text-slate-900 dark:text-white">
                  {track.title}
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {track.desc}
                </p>
              </div>
              <div className="inline-flex items-center gap-1 text-xs font-bold text-sky-700 dark:text-sky-300 group-hover:gap-2 transition-all">
                <span>{track.cta}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </button>
          ))}
        </div>
      </div>

      <EducationalNotice />

      {/* Quick Launch Visualizers */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
            Jump Directly to Interactive Visualizations
          </h2>
          <span className="text-xs font-mono font-bold text-sky-700 dark:text-sky-300">
            CLICK ANY LAB TO SIMULATE STEP-BY-STEP
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { id: 'gan' as VisualizerId, tag: '01 • ADVERSARIAL', border: 'border-t-sky-500', title: 'GAN Adversarial Game', desc: 'Watch Generator & Discriminator converge toward the real distribution.' },
            { id: 'vae' as VisualizerId, tag: '02 • LATENT SPACE', border: 'border-t-amber-500', title: 'VAE Latent Space', desc: 'Adjust latent sliders (z₁, z₂) and inspect reparameterization & KL loss.' },
            { id: 'transformer' as VisualizerId, tag: '03 • ATTENTION', border: 'border-t-indigo-500', title: 'Transformer Self-Attention', desc: 'Click tokens to inspect causal attention weights & next-token softmax.' },
            { id: 'diffusion' as VisualizerId, tag: '04 • DENOISING', border: 'border-t-purple-500', title: 'Diffusion Forward & Reverse', desc: 'Step through noise corruption and iterative denoising on a 16×16 grid.' },
            { id: 'rag' as VisualizerId, tag: '05 • RETRIEVAL', border: 'border-t-emerald-500', title: 'RAG Vector Retrieval', desc: 'Explore embeddings, cosine similarity ranking, and grounded citations.' },
            { id: 'prompt' as VisualizerId, tag: '06 • STEERING', border: 'border-t-blue-600', title: 'Prompt Engineering Builder', desc: 'Toggle Role, Context, Constraints, Few-Shot, and Format live.' },
          ].map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => launchViz(card.id)}
              className={`eng-card text-left rounded-2xl border border-slate-200 dark:border-slate-700 border-t-4 ${card.border} bg-white dark:bg-slate-900 p-4 group`}
            >
              <div className="flex items-center justify-between text-[10px] font-mono font-extrabold tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                <span>{card.tag}</span>
                <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-sky-600 group-hover:translate-x-0.5 transition-all" />
              </div>
              <div className="font-extrabold text-base text-slate-900 dark:text-white group-hover:text-sky-700 dark:group-hover:text-sky-300 transition-colors">
                {card.title}
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1.5">
                {card.desc}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Curriculum Map */}
      <div>
        <h2 className="text-xl font-black text-slate-900 dark:text-white mb-3">
          Complete Academic & Exam Syllabus Map
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'Fundamentals', count: `${FUNDAMENTALS_TOPICS.length} Core Modules`, target: 'fundamentals' as const },
            { label: 'GenAI Types', count: `${GENAI_TYPES_DATA.length} Modalities & Tasks`, target: 'types' as const },
            { label: 'Architectures', count: `6 Model Families`, target: 'architectures' as const },
            { label: 'Methods', count: `${METHODS_DATA.length} Techniques`, target: 'methods' as const },
            { label: 'Tools & Platforms', count: `${TOOLS_DATA.length} Ecosystem Entries`, target: 'tools' as const },
            { label: 'SP Topics', count: `${SPECIAL_TOPICS_DATA.length} Special Topics`, target: 'special-topics' as const },
            { label: 'Math & Formulas', count: `${MATH_TOPICS.length} Worked Derivations`, target: 'math' as const },
            { label: 'Compare & Revise', count: `${COMPARISON_TABLES.length} Tables + Quiz`, target: 'comparisons' as const },
          ].map((item, idx) => (
            <button
              key={item.label}
              type="button"
              onClick={() => setActiveSection(item.target)}
              className="eng-card rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 text-left hover:border-sky-500"
            >
              <div className="text-[10px] font-mono font-bold text-slate-400">
                MODULE 0{idx + 1}
              </div>
              <div className="text-sm font-extrabold text-slate-900 dark:text-white mt-0.5">
                {item.label}
              </div>
              <div className="text-xs text-sky-700 dark:text-sky-300 font-semibold mt-1">
                {item.count}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export const FundamentalsSection: React.FC = () => {
  const search = usePlaygroundStore((s) => s.searchQuery);
  const filtered = FUNDAMENTALS_TOPICS.filter((t) =>
    matchesSearch(search, t.title, t.what, t.why, t.where, t.how)
  );
  const { isOpen, toggle, expandAll, collapseAll } = useExpandableCards(FUNDAMENTALS_TOPICS[0]?.id);
  const hasSearch = search.trim().length > 0;

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          1. Generative AI Fundamentals
        </h2>
        <p className="text-slate-600 dark:text-slate-300 mt-1">
          Core foundations from Artificial Intelligence and Discriminative vs. Generative modeling
          to Foundation Models, LLMs, training loops, and ethics.
        </p>
      </div>

      <ExpandControlsBar
        visibleCount={filtered.length}
        totalCount={FUNDAMENTALS_TOPICS.length}
        onExpandAll={() => expandAll(filtered.map((f) => f.id))}
        onCollapseAll={collapseAll}
      />

      <div className="space-y-4">
        {filtered.map((topic, index) => (
          <TopicCard
            key={topic.id}
            id={topic.id}
            title={`${index + 1}. ${topic.title}`}
            summary={topic.what}
            badge={topic.badge}
            accentBorderClass="border-l-sky-500"
            isExpanded={isOpen(topic.id, hasSearch)}
            onToggleExpand={() => toggle(topic.id)}
          >
            <WhatWhyHowWhere
              what={topic.what}
              why={topic.why}
              how={topic.how}
              where={topic.where}
            />

            <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3.5 text-xs sm:text-sm space-y-1">
              <div className="font-bold text-slate-800 dark:text-slate-100">
                Real-World Example
              </div>
              <div>
                <strong>Input:</strong> {topic.example.input}
              </div>
              <div>
                <strong>Process:</strong> {topic.example.process}
              </div>
              <div className="text-emerald-700 dark:text-emerald-300 font-medium">
                <strong>Output:</strong> {topic.example.output}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm">
              <div className="rounded-lg bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800 p-3">
                <div className="font-bold text-emerald-800 dark:text-emerald-300 mb-1">
                  Advantages
                </div>
                <ul className="list-disc list-inside space-y-0.5 text-slate-700 dark:text-slate-300">
                  {topic.advantages.map((a, i) => (
                    <li key={i}>{a}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-lg bg-rose-50/60 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-800 p-3">
                <div className="font-bold text-rose-800 dark:text-rose-300 mb-1">
                  Limitations & Considerations
                </div>
                <ul className="list-disc list-inside space-y-0.5 text-slate-700 dark:text-slate-300">
                  {topic.limitations.map((l, i) => (
                    <li key={i}>{l}</li>
                  ))}
                </ul>
              </div>
            </div>

            {topic.diagram && <FlowDiagram diagram={topic.diagram} />}
          </TopicCard>
        ))}
      </div>
    </div>
  );
};

const TYPE_CATEGORIES = [
  'All',
  'Text Generation',
  'Image Generation',
  'Audio Generation',
  'Video Generation',
  'Code Generation',
  'Multimodal Generation',
] as const;

export const TypesSection: React.FC = () => {
  const [selectedCat, setSelectedCat] = useState<(typeof TYPE_CATEGORIES)[number]>('All');
  const search = usePlaygroundStore((s) => s.searchQuery);

  const filtered = GENAI_TYPES_DATA.filter((item) => {
    const catOk = selectedCat === 'All' || item.category === selectedCat;
    return (
      catOk &&
      matchesSearch(
        search,
        item.title,
        item.category,
        item.what,
        item.why,
        item.toolsAndModels
      )
    );
  });

  const { isOpen, toggle, expandAll, collapseAll } = useExpandableCards(GENAI_TYPES_DATA[0]?.id);
  const hasSearch = search.trim().length > 0;

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          2. Types of Generative AI
        </h2>
        <p className="text-slate-600 dark:text-slate-300 mt-1">
          Explore Text, Image, Audio, Video, Code, and Multimodal generation—each with workflows,
          examples, applications, advantages, limitations, and tools.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {TYPE_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCat(cat)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-bold border transition-colors ${
              selectedCat === cat
                ? 'bg-sky-600 text-white border-sky-600'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-700'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <ExpandControlsBar
        visibleCount={filtered.length}
        totalCount={GENAI_TYPES_DATA.length}
        onExpandAll={() => expandAll(filtered.map((f) => f.id))}
        onCollapseAll={collapseAll}
      />

      <div className="space-y-4">
        {filtered.map((item) => (
          <TopicCard
            key={item.id}
            id={item.id}
            title={item.title}
            summary={item.what}
            badge={item.category}
            accentBorderClass="border-l-indigo-500"
            isExpanded={isOpen(item.id, hasSearch)}
            onToggleExpand={() => toggle(item.id)}
          >
            <WhatWhyHowWhere
              what={item.what}
              why={item.why}
              how={item.how}
              where={item.where}
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
              <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3.5 text-xs sm:text-sm space-y-1.5">
                <div className="font-bold text-slate-800 dark:text-slate-100">
                  Input / Output Example
                </div>
                <div>
                  <strong>Input:</strong> {item.inputOutputExample.input}
                </div>
                <div className="text-emerald-700 dark:text-emerald-300">
                  <strong>Output:</strong>{' '}
                  <span className="whitespace-pre-wrap">{item.inputOutputExample.output}</span>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3.5 text-xs sm:text-sm space-y-2">
                <div>
                  <strong>Real-World Applications:</strong> {item.applications.join(' • ')}
                </div>
                <div>
                  <strong>Relevant Tools & Models:</strong>{' '}
                  <span className="text-sky-700 dark:text-sky-300 font-medium">
                    {item.toolsAndModels.join(', ')}
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm">
              <div className="rounded-lg bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800 p-3">
                <strong className="text-emerald-800 dark:text-emerald-300">Advantages: </strong>
                {item.advantages.join('; ')}
              </div>
              <div className="rounded-lg bg-rose-50/60 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-800 p-3">
                <strong className="text-rose-800 dark:text-rose-300">Limitations: </strong>
                {item.limitations.join('; ')}
              </div>
            </div>

            <FlowDiagram diagram={item.diagram} />
          </TopicCard>
        ))}
      </div>
    </div>
  );
};

export const ArchitecturesSection: React.FC = () => {
  const search = usePlaygroundStore((s) => s.searchQuery);
  const setActiveSection = usePlaygroundStore((s) => s.setActiveSection);
  const setActiveVisualizer = usePlaygroundStore((s) => s.setActiveVisualizer);

  const filtered = ARCHITECTURES_DATA.filter((a) =>
    matchesSearch(search, a.title, a.family, a.definition, a.what, a.applications)
  );
  const { isOpen, toggle, expandAll, collapseAll } = useExpandableCards(ARCHITECTURES_DATA[0]?.id);
  const hasSearch = search.trim().length > 0;

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          3. Generative AI Models & Architectures
        </h2>
        <p className="text-slate-600 dark:text-slate-300 mt-1">
          Deep dive into GANs, VAEs, Transformers (GPT/BERT/T5), Diffusion, Autoregressive models,
          Normalizing Flows, Energy-Based Models, and State Space Models.
        </p>
      </div>

      <ExpandControlsBar
        visibleCount={filtered.length}
        totalCount={ARCHITECTURES_DATA.length}
        onExpandAll={() => expandAll(filtered.map((f) => f.id))}
        onCollapseAll={collapseAll}
      />

      <div className="space-y-4">
        {filtered.map((arch) => (
          <TopicCard
            key={arch.id}
            id={arch.id}
            title={arch.title}
            summary={arch.definition}
            badge={arch.family}
            accentBorderClass="border-l-purple-500"
            isExpanded={isOpen(arch.id, hasSearch)}
            onToggleExpand={() => toggle(arch.id)}
            extraAction={
              arch.linkedVisualizer ? (
                <button
                  type="button"
                  onClick={() => {
                    setActiveVisualizer(arch.linkedVisualizer!);
                    setActiveSection('visual-lab');
                  }}
                  className="inline-flex items-center gap-1 rounded-lg bg-sky-600 hover:bg-sky-700 px-3 py-1.5 text-xs font-bold text-white"
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>Open Visualizer</span>
                </button>
              ) : undefined
            }
          >
            <WhatWhyHowWhere
              what={arch.what}
              why={arch.why}
              how={arch.how}
              where={arch.where}
            />

            <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Core Mathematical Formula & Numerical Example
              </div>
              <MathFormula latex={arch.formulaLatex} />
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                {arch.formulaExplanation}
              </p>
              <div className="rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-3 text-xs sm:text-sm font-mono text-sky-900 dark:text-sky-200">
                <strong>Worked Example:</strong> {arch.numericalExample}
              </div>
            </div>

            {arch.variants && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {arch.variants.map((v) => (
                  <div
                    key={v.name}
                    className="rounded-xl border border-slate-200 dark:border-slate-700 p-3 bg-white dark:bg-slate-900"
                  >
                    <div className="text-sm font-bold text-slate-900 dark:text-white">{v.name}</div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">{v.summary}</p>
                  </div>
                ))}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs sm:text-sm">
              <div className="rounded-lg border border-emerald-200 dark:border-emerald-800 bg-emerald-50/50 dark:bg-emerald-950/20 p-3">
                <strong className="text-emerald-800 dark:text-emerald-300">Advantages: </strong>
                {arch.advantages.join(' ')}
              </div>
              <div className="rounded-lg border border-rose-200 dark:border-rose-800 bg-rose-50/50 dark:bg-rose-950/20 p-3">
                <strong className="text-rose-800 dark:text-rose-300">Limitations: </strong>
                {arch.limitations.join(' ')}
              </div>
              <div className="rounded-lg border border-sky-200 dark:border-sky-800 bg-sky-50/50 dark:bg-sky-950/20 p-3">
                <strong className="text-sky-800 dark:text-sky-300">Comparison: </strong>
                {arch.comparisonNote}
              </div>
            </div>

            <FlowDiagram diagram={arch.diagram} />
          </TopicCard>
        ))}
      </div>
    </div>
  );
};

const METHOD_GROUPS = [
  'All',
  'Prompting & In-Context',
  'Knowledge & Retrieval',
  'Adaptation & Alignment',
  'Decoding & Optimization',
  'Agents & Context',
] as const;

export const MethodsSection: React.FC = () => {
  const [group, setGroup] = useState<(typeof METHOD_GROUPS)[number]>('All');
  const search = usePlaygroundStore((s) => s.searchQuery);

  const filtered = METHODS_DATA.filter((m) => {
    const gOk = group === 'All' || m.group === group;
    return gOk && matchesSearch(search, m.title, m.group, m.what, m.why, m.where);
  });

  const { isOpen, toggle, expandAll, collapseAll } = useExpandableCards(METHODS_DATA[0]?.id);
  const hasSearch = search.trim().length > 0;

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          4. Generative AI Methods & Techniques
        </h2>
        <p className="text-slate-600 dark:text-slate-300 mt-1">
          All 24 essential techniques—from Prompt Engineering, Chain-of-Thought, and RAG to LoRA,
          RLHF/DPO, Tokenization, Sampling, Quantization, Distillation, and Tool Calling.
        </p>
      </div>

      <SamplingLab />

      <div className="flex flex-wrap gap-2">
        {METHOD_GROUPS.map((g) => (
          <button
            key={g}
            type="button"
            onClick={() => setGroup(g)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-bold border ${
              group === g
                ? 'bg-sky-600 text-white border-sky-600'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-700'
            }`}
          >
            {g}
          </button>
        ))}
      </div>

      <ExpandControlsBar
        visibleCount={filtered.length}
        totalCount={METHODS_DATA.length}
        onExpandAll={() => expandAll(filtered.map((f) => f.id))}
        onCollapseAll={collapseAll}
      />

      <div className="space-y-4">
        {filtered.map((m) => (
          <TopicCard
            key={m.id}
            id={m.id}
            title={m.title}
            summary={m.what}
            badge={m.group}
            accentBorderClass="border-l-amber-500"
            isExpanded={isOpen(m.id, hasSearch)}
            onToggleExpand={() => toggle(m.id)}
          >
            <WhatWhyHowWhere what={m.what} why={m.why} how={m.how} where={m.where} />

            {m.formulaLatex && (
              <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3">
                <MathFormula latex={m.formulaLatex} />
              </div>
            )}

            <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3.5 text-xs sm:text-sm space-y-1">
              <div className="font-bold text-slate-800 dark:text-slate-100">
                Practical Example: {m.practicalExample.scenario}
              </div>
              <div>
                <strong>Input:</strong> {m.practicalExample.input}
              </div>
              <div className="text-emerald-700 dark:text-emerald-300 font-medium">
                <strong>Output:</strong> {m.practicalExample.output}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs sm:text-sm">
              <div className="rounded-lg bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800 p-3">
                <strong>Advantages: </strong>
                {m.advantages.join('; ')}
              </div>
              <div className="rounded-lg bg-rose-50/50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-800 p-3">
                <strong>Limitations: </strong>
                {m.limitations.join('; ')}
              </div>
              <div className="rounded-lg bg-sky-50/50 dark:bg-sky-950/20 border border-sky-200 dark:border-sky-800 p-3">
                <strong>Comparison: </strong>
                {m.comparison}
              </div>
            </div>

            <FlowDiagram diagram={m.diagram} />
          </TopicCard>
        ))}
      </div>
    </div>
  );
};

const TOOL_CATEGORIES = [
  'All',
  'Text & LLM Platforms',
  'Image Generation',
  'Video Generation',
  'Audio Generation',
  'Development & Model Platforms',
] as const;

const KIND_BADGE: Record<ToolKind, string> = {
  Model: 'bg-purple-100 text-purple-800 dark:bg-purple-900/60 dark:text-purple-200',
  Application: 'bg-sky-100 text-sky-800 dark:bg-sky-900/60 dark:text-sky-200',
  Framework: 'bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-200',
  Platform: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200',
};

export const ToolsSection: React.FC = () => {
  const [cat, setCat] = useState<(typeof TOOL_CATEGORIES)[number]>('All');
  const search = usePlaygroundStore((s) => s.searchQuery);

  const filtered = TOOLS_DATA.filter((t) => {
    const cOk = cat === 'All' || t.category === cat;
    return cOk && matchesSearch(search, t.name, t.kind, t.purpose, t.whatItDoes, t.category);
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          5. Generative AI Tools, Models, Frameworks & Platforms
        </h2>
        <p className="text-slate-600 dark:text-slate-300 mt-1">
          Offline educational reference of widely used platforms—explicitly distinguishing Models,
          Applications, Frameworks, and Platforms. No API keys or external calls required.
        </p>
      </div>

      {/* Clear Distinction Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { kind: 'Model' as ToolKind, desc: 'The trained neural network weights themselves (e.g., Stable Diffusion, FLUX, Gemini).' },
          { kind: 'Application' as ToolKind, desc: 'End-user software UI built around models (e.g., ChatGPT, LM Studio, Suno).' },
          { kind: 'Framework' as ToolKind, desc: 'Developer code libraries for orchestrating pipelines (e.g., LangChain, LlamaIndex).' },
          { kind: 'Platform' as ToolKind, desc: 'Hosting, compute, or hub ecosystems serving models & tools (e.g., Hugging Face, Colab, Ollama).' },
        ].map((d) => (
          <div
            key={d.kind}
            className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3.5"
          >
            <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${KIND_BADGE[d.kind]}`}>
              {d.kind}
            </span>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-2">{d.desc}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        {TOOL_CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCat(c)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-bold border ${
              cat === c
                ? 'bg-sky-600 text-white border-sky-600'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-700'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((tool) => (
          <article
            key={tool.id}
            className="eng-card rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 space-y-3 shadow-sm"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  {tool.category}
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{tool.name}</h3>
              </div>
              <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold shrink-0 ${KIND_BADGE[tool.kind]}`}>
                {tool.kind}
              </span>
            </div>

            <p className="text-sm text-slate-700 dark:text-slate-200">{tool.whatItDoes}</p>

            <div className="rounded-lg bg-slate-50 dark:bg-slate-800/60 p-3 text-xs space-y-1">
              <div>
                <strong>Main Purpose:</strong> {tool.purpose}
              </div>
              <div>
                <strong>Typical Input:</strong> {tool.typicalInput}
              </div>
              <div>
                <strong>Typical Output:</strong> {tool.typicalOutput}
              </div>
              <div>
                <strong>Applications:</strong> {tool.applications.join(' • ')}
              </div>
            </div>

            <div className="rounded-lg border border-sky-200 dark:border-sky-800 bg-sky-50/50 dark:bg-sky-950/20 px-3 py-2 text-xs text-sky-900 dark:text-sky-200">
              <Wrench className="w-3.5 h-3.5 inline mr-1.5" />
              <strong>Key Distinction:</strong> {tool.distinctionNote}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

const SP_CLUSTERS = [
  'All',
  'Domain Applications',
  'Systems & Agents',
  'Governance, Safety & Trust',
] as const;

export const SpecialTopicsSection: React.FC = () => {
  const [cluster, setCluster] = useState<(typeof SP_CLUSTERS)[number]>('All');
  const search = usePlaygroundStore((s) => s.searchQuery);

  const filtered = SPECIAL_TOPICS_DATA.filter((sp) => {
    const cOk = cluster === 'All' || sp.cluster === cluster;
    return (
      cOk &&
      matchesSearch(
        search,
        sp.title,
        sp.cluster,
        sp.definition,
        sp.purpose,
        sp.realWorldExample
      )
    );
  });

  const { isOpen, toggle, expandAll, collapseAll } = useExpandableCards(SPECIAL_TOPICS_DATA[0]?.id);
  const hasSearch = search.trim().length > 0;

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          6. Special Purpose (SP) Generative AI Topics
        </h2>
        <p className="text-slate-600 dark:text-slate-300 mt-1">
          Specialized vertical domains (Healthcare, Education, Finance, Science, Legal, Agriculture,
          Cybersecurity), Enterprise & Agentic systems, and Responsible AI / Governance.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {SP_CLUSTERS.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCluster(c)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-bold border ${
              cluster === c
                ? 'bg-emerald-600 text-white border-emerald-600'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-700'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <ExpandControlsBar
        visibleCount={filtered.length}
        totalCount={SPECIAL_TOPICS_DATA.length}
        onExpandAll={() => expandAll(filtered.map((f) => f.id))}
        onCollapseAll={collapseAll}
      />

      <div className="space-y-4">
        {filtered.map((sp) => (
          <TopicCard
            key={sp.id}
            id={sp.id}
            title={sp.title}
            summary={sp.definition}
            badge={sp.cluster}
            accentBorderClass="border-l-emerald-500"
            isExpanded={isOpen(sp.id, hasSearch)}
            onToggleExpand={() => toggle(sp.id)}
          >
            <div className="text-sm text-slate-700 dark:text-slate-200 flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <strong>Purpose:</strong> {sp.purpose}
              </div>
            </div>

            <WhatWhyHowWhere
              what={sp.what}
              why={sp.why}
              how={sp.workingPrinciple}
              where={sp.where}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm">
              <div className="rounded-lg bg-sky-50/50 dark:bg-sky-950/20 border border-sky-200 dark:border-sky-800 p-3">
                <strong>Practical Use Case:</strong> {sp.practicalUseCase}
              </div>
              <div className="rounded-lg bg-purple-50/50 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-800 p-3">
                <strong>Real-World Example:</strong> {sp.realWorldExample}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm">
              <div className="rounded-lg bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800 p-3">
                <strong className="text-emerald-800 dark:text-emerald-300">Benefits: </strong>
                {sp.benefits.join('; ')}
              </div>
              <div className="rounded-lg bg-rose-50/60 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-800 p-3">
                <strong className="text-rose-800 dark:text-rose-300">Challenges: </strong>
                {sp.challenges.join('; ')}
              </div>
            </div>

            <FlowDiagram diagram={sp.diagram} />
          </TopicCard>
        ))}
      </div>
    </div>
  );
};

export const MathSection: React.FC = () => {
  const search = usePlaygroundStore((s) => s.searchQuery);
  const filtered = MATH_TOPICS.filter((m) =>
    matchesSearch(search, m.title, m.simpleExplanation, m.whereUsed)
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          9. Mathematical & Technical Foundations
        </h2>
        <p className="text-slate-600 dark:text-slate-300 mt-1">
          Every core Generative AI equation explained in plain English, with every variable defined
          and worked through a small concrete numerical example.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {filtered.map((m) => (
          <article
            key={m.id}
            className="eng-card rounded-2xl border border-slate-200 dark:border-slate-700 border-t-4 border-t-sky-500 bg-white dark:bg-slate-900 p-5 space-y-3 shadow-sm"
          >
            <div className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-sky-600 shrink-0" />
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">{m.title}</h3>
            </div>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {m.simpleExplanation}
            </p>

            <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-3">
              <MathFormula latex={m.formulaLatex} />
            </div>

            <div className="space-y-1 text-xs">
              <div className="font-bold uppercase tracking-wider text-slate-500">
                Variables Defined
              </div>
              {m.variables.map((v) => (
                <div key={v.symbol} className="flex items-baseline gap-2">
                  <span className="font-mono font-bold text-sky-700 dark:text-sky-300 shrink-0">
                    <MathFormula latex={v.symbol} displayMode={false} />
                  </span>
                  <span className="text-slate-600 dark:text-slate-300">— {v.meaning}</span>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50/50 dark:bg-emerald-950/20 p-3.5 text-xs space-y-1.5">
              <div className="font-bold text-emerald-900 dark:text-emerald-200">
                Numerical Example
              </div>
              <div className="text-slate-700 dark:text-slate-300">{m.numericalExample.setup}</div>
              <ul className="list-disc list-inside space-y-0.5 font-mono text-slate-800 dark:text-slate-200">
                {m.numericalExample.steps.map((s, idx) => (
                  <li key={idx}>{s}</li>
                ))}
              </ul>
              <div className="font-bold text-emerald-800 dark:text-emerald-300">
                Result: {m.numericalExample.result}
              </div>
            </div>

            <div className="text-xs text-slate-500 dark:text-slate-400">
              <strong>Where used:</strong> {m.whereUsed}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export const ComparisonsSection: React.FC = () => {
  const search = usePlaygroundStore((s) => s.searchQuery);
  const filteredTables = COMPARISON_TABLES.filter((t) =>
    matchesSearch(search, t.title, t.subtitle, t.keyTakeaway)
  );

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          10. Comparison Tables, Self-Check Quiz & Revision
        </h2>
        <p className="text-slate-600 dark:text-slate-300 mt-1">
          Test yourself with the interactive quiz, review side-by-side tables, and brush up on
          high-yield exam definitions and FAQs.
        </p>
      </div>

      {/* Interactive Self-Check Quiz */}
      <QuickQuizCard />

      {/* Tables */}
      <div className="space-y-6">
        {filteredTables.map((table) => (
          <section
            key={table.id}
            className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 space-y-3 shadow-sm"
          >
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">{table.title}</h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                {table.subtitle}
              </p>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead className="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100">
                  <tr>
                    {table.columns.map((col) => (
                      <th key={col} className="px-3.5 py-2.5 font-bold border-b border-slate-200 dark:border-slate-700">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                  {table.rows.map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40">
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`px-3.5 py-2.5 align-top ${
                            cIdx === 0
                              ? 'font-semibold text-slate-900 dark:text-white'
                              : 'text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="rounded-lg bg-sky-50 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-800 px-3.5 py-2 text-xs sm:text-sm text-sky-900 dark:text-sky-200 flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-sky-600" />
              <span>
                <strong>Key Takeaway:</strong> {table.keyTakeaway}
              </span>
            </div>
          </section>
        ))}
      </div>

      {/* Revision Glossary */}
      <div className="space-y-3">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white">
          Quick Revision Key Definitions
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {REVISION_GLOSSARY.map((item) => (
            <div
              key={item.id}
              className="eng-card rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 space-y-1.5"
            >
              <div className="text-base font-bold text-sky-700 dark:text-sky-300">{item.term}</div>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                {item.definition}
              </p>
              <div className="text-xs font-medium text-emerald-700 dark:text-emerald-300 pt-1">
                Exam Tip: {item.keyPoint}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FAQs */}
      <div className="space-y-3">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-purple-600" />
          <span>Frequently Asked Questions</span>
        </h3>
        <div className="space-y-3">
          {FAQ_ITEMS.map((faq, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4"
            >
              <div className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                Q: {faq.question}
              </div>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 mt-1.5 leading-relaxed">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
