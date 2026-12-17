import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUp,
  BookOpen,
  CheckCircle2,
  Compass,
  Cpu,
  FlaskConical,
  GitCompare,
  GraduationCap,
  Layers,
  Monitor,
  Moon,
  Search,
  Shield,
  Sigma,
  Sun,
  Wrench,
  X,
} from 'lucide-react';
import { SectionId } from './types';
import { usePlaygroundStore } from './store/usePlaygroundStore';
import { searchAllTopics, TOTAL_CURRICULUM_TOPICS } from './datasets/searchIndex';
import { VisualLabSection } from './components/VisualLabSection';
import {
  ArchitecturesSection,
  ComparisonsSection,
  FundamentalsSection,
  MathSection,
  MethodsSection,
  OverviewSection,
  SpecialTopicsSection,
  ToolsSection,
  TypesSection,
} from './components/Sections';

const NAV_ITEMS: {
  id: SectionId;
  label: string;
  icon: React.FC<{ className?: string }>;
}[] = [
  { id: 'overview', label: 'Overview', icon: Compass },
  { id: 'fundamentals', label: 'Fundamentals', icon: BookOpen },
  { id: 'types', label: 'GenAI Types', icon: Layers },
  { id: 'architectures', label: 'Architectures', icon: Cpu },
  { id: 'methods', label: 'Methods', icon: FlaskConical },
  { id: 'tools', label: 'Tools & Platforms', icon: Wrench },
  { id: 'special-topics', label: 'Special Purpose (SP)', icon: Shield },
  { id: 'visual-lab', label: 'Visual Lab', icon: GraduationCap },
  { id: 'math', label: 'Math & Formulas', icon: Sigma },
  { id: 'comparisons', label: 'Compare & Revise', icon: GitCompare },
];

export function App() {
  const activeSection = usePlaygroundStore((s) => s.activeSection);
  const setActiveSection = usePlaygroundStore((s) => s.setActiveSection);
  const theme = usePlaygroundStore((s) => s.theme);
  const toggleTheme = usePlaygroundStore((s) => s.toggleTheme);
  const projectorMode = usePlaygroundStore((s) => s.projectorMode);
  const toggleProjectorMode = usePlaygroundStore((s) => s.toggleProjectorMode);
  const searchQuery = usePlaygroundStore((s) => s.searchQuery);
  const setSearchQuery = usePlaygroundStore((s) => s.setSearchQuery);
  const studiedCount = usePlaygroundStore((s) => s.studiedIds.length);

  const [searchFocused, setSearchFocused] = useState(false);
  const [showBackTop, setShowBackTop] = useState(false);

  const globalHits = searchAllTopics(searchQuery);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');

    if (projectorMode) root.classList.add('projector-mode');
    else root.classList.remove('projector-mode');
  }, [theme, projectorMode]);

  useEffect(() => {
    const onScroll = () => {
      setShowBackTop(window.scrollY > 360);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (id: SectionId) => {
    setActiveSection(id);
    window.scrollTo?.({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 bg-engineering-grid text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors">
      {/* Bold Top Animated Spectrum Bar */}
      <div className="h-1 w-full hero-accent-bar" />

      {/* Sticky Academic Studio Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200/90 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => handleNavClick('overview')}
            className="flex items-center gap-3 text-left group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 via-indigo-600 to-amber-500 text-white flex items-center justify-center font-black text-sm shadow-md group-hover:scale-105 transition-transform">
              AI
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-base sm:text-lg font-black tracking-tight text-slate-900 dark:text-white">
                  Generative AI Playground
                </span>
                <span className="hidden md:inline-flex items-center gap-1 rounded-md bg-slate-900 dark:bg-sky-950 text-sky-300 px-2 py-0.5 text-[10px] font-mono font-bold border border-sky-500/30">
                  ENG • CS/AI LAB
                </span>
              </div>
              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Interactive Academic Learning & SP Topics • 100% Offline Engine
              </div>
            </div>
          </button>

          {/* Search, Study Progress & Display Controls */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Live Studied Progress Pill */}
            <div
              className="hidden lg:inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-1.5 text-xs font-bold text-emerald-800 dark:text-emerald-300"
              title="Mark topics as studied inside any section to track your progress"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>
                Studied: {studiedCount}/{TOTAL_CURRICULUM_TOPICS}
              </span>
            </div>

            {/* Global Instant Search */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => window.setTimeout(() => setSearchFocused(false), 180)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSearchFocused(true);
                }}
                placeholder="Search any topic (LoRA, RAG, GAN...)"
                aria-label="Filter topics"
                className="w-52 sm:w-64 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 pl-8 pr-7 py-1.5 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear filter"
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}

              {/* Instant Global Jump Dropdown */}
              {searchFocused && searchQuery.trim().length > 0 && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xl z-50 overflow-hidden">
                  <div className="px-3 py-2 text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500 bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
                    Quick Jump ({globalHits.length} matches across all modules)
                  </div>
                  {globalHits.length === 0 ? (
                    <div className="p-3 text-xs text-slate-500">
                      No matching topics found for "{searchQuery}".
                    </div>
                  ) : (
                    <div className="max-h-72 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
                      {globalHits.map((hit) => (
                        <button
                          key={`${hit.section}-${hit.id}`}
                          type="button"
                          onMouseDown={(e) => {
                            e.preventDefault();
                            setActiveSection(hit.section);
                            setSearchFocused(false);
                            window.scrollTo?.({ top: 0, behavior: 'smooth' });
                          }}
                          className="w-full text-left px-3 py-2.5 hover:bg-sky-50 dark:hover:bg-sky-950/40 flex items-center justify-between gap-2 transition-colors"
                        >
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
                              {hit.title}
                            </div>
                            <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                              {hit.sectionLabel} • {hit.snippet}
                            </div>
                          </div>
                          <ArrowRight className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={toggleProjectorMode}
              aria-pressed={projectorMode}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-bold transition-colors ${
                projectorMode
                  ? 'border-sky-600 bg-sky-600 text-white shadow-sm'
                  : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-sky-400'
              }`}
              title="Increase base font scale for classroom projection"
            >
              <Monitor className="w-4 h-4" />
              <span className="hidden sm:inline">Projector</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle light or dark theme"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-2.5 py-1.5 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700"
            >
              {theme === 'light' ? (
                <>
                  <Moon className="w-4 h-4" />
                  <span className="hidden sm:inline">Dark</span>
                </>
              ) : (
                <>
                  <Sun className="w-4 h-4 text-amber-400" />
                  <span className="hidden sm:inline">Light</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Single-Page Section Navigation Bar */}
        <nav
          aria-label="Learning modules"
          className="border-t border-slate-200/80 dark:border-slate-800 bg-slate-100/70 dark:bg-slate-900/70"
        >
          <div className="max-w-7xl mx-auto px-4 py-2 flex items-center gap-1.5 overflow-x-auto">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs sm:text-sm font-bold transition-all ${
                    active
                      ? 'bg-gradient-to-r from-sky-600 to-indigo-600 text-white shadow-md scale-[1.02]'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      </header>

      {/* Main Content Workspace with Smooth Section Reveal */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6 sm:py-8">
        <div key={activeSection} className="animate-fade-slide-up">
          {activeSection === 'overview' && <OverviewSection />}
          {activeSection === 'fundamentals' && <FundamentalsSection />}
          {activeSection === 'types' && <TypesSection />}
          {activeSection === 'architectures' && <ArchitecturesSection />}
          {activeSection === 'methods' && <MethodsSection />}
          {activeSection === 'tools' && <ToolsSection />}
          {activeSection === 'special-topics' && <SpecialTopicsSection />}
          {activeSection === 'visual-lab' && <VisualLabSection />}
          {activeSection === 'math' && <MathSection />}
          {activeSection === 'comparisons' && <ComparisonsSection />}
        </div>
      </main>

      {/* Floating Back-to-Top Button */}
      {showBackTop && (
        <button
          type="button"
          onClick={() => window.scrollTo?.({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-1.5 rounded-full bg-slate-900 dark:bg-sky-600 text-white px-3.5 py-2 text-xs font-bold shadow-lg hover:scale-105 transition-transform"
        >
          <ArrowUp className="w-4 h-4" />
          <span className="hidden sm:inline">Top</span>
        </button>
      )}

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 py-4 px-4 text-center text-xs font-medium text-slate-500 dark:text-slate-400">
        Generative AI Playground • Built for CS / AI & Data Science Engineering Students • 100%
        Offline Browser Simulation
      </footer>
    </div>
  );
}

export default App;
