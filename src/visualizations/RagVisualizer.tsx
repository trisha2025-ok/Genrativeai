import React from 'react';
import { Database, FileText, Search, Sparkles, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { usePlaygroundStore } from '../store/usePlaygroundStore';
import {
  RAG_QUERIES,
  RAG_STEPS,
  runRagRetrieval,
} from '../simulations/ragSimulation';
import { SimControlsBar } from '../components/SimControlsBar';

const TOPIC_LABELS = ['Hallucinations', 'RAG', 'LoRA', 'Attention', 'Privacy', 'Diffusion'];

export const RagVisualizer: React.FC = () => {
  const step = usePlaygroundStore((s) => s.simulations.rag.step);
  const queryId = usePlaygroundStore((s) => s.ragQueryId);
  const topK = usePlaygroundStore((s) => s.ragTopK);
  const setQuery = usePlaygroundStore((s) => s.setRagQuery);
  const setTopK = usePlaygroundStore((s) => s.setRagTopK);

  const stepInfo = RAG_STEPS[step] ?? RAG_STEPS[0];
  const { query, scored, retrieved } = runRagRetrieval(queryId, topK);

  return (
    <div className="space-y-5">
      {/* Query Controls */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1.5 flex-1 min-w-[260px]">
          <label htmlFor="rag-query-select" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Select Student Query
          </label>
          <select
            id="rag-query-select"
            value={queryId}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm font-semibold text-slate-900 dark:text-white"
          >
            {RAG_QUERIES.map((q) => (
              <option key={q.id} value={q.id}>
                {q.query}
              </option>
            ))}
          </select>
        </div>

        <div className="w-44">
          <label htmlFor="rag-topk" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
            Top-K Chunks: {topK}
          </label>
          <input
            id="rag-topk"
            type="range"
            min={1}
            max={4}
            step={1}
            value={topK}
            onChange={(e) => setTopK(Number(e.target.value))}
            className="w-full accent-sky-600"
          />
        </div>
      </div>

      {/* Main RAG Pipeline Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Query Embedding + Vector DB Matches */}
        <div className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 space-y-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              <Search className="w-3.5 h-3.5 text-sky-600" />
              <span>Query Semantic Embedding (6D Toy Concept Vector)</span>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {query.embedding.map((val, idx) => (
                <div
                  key={TOPIC_LABELS[idx]}
                  className={`rounded-lg border p-2 text-center transition-opacity ${
                    step >= 1
                      ? 'border-sky-200 dark:border-sky-800 bg-sky-50/70 dark:bg-sky-950/30 opacity-100'
                      : 'border-slate-200 dark:border-slate-700 opacity-40'
                  }`}
                >
                  <div className="text-[10px] font-medium text-slate-500 truncate">
                    {TOPIC_LABELS[idx]}
                  </div>
                  <div className="text-xs font-mono font-bold text-sky-700 dark:text-sky-300 mt-0.5">
                    {val.toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              <Database className="w-3.5 h-3.5 text-purple-600" />
              <span>Vector Database Cosine Similarity Ranking</span>
            </div>
            <div className="space-y-2">
              {scored.map(({ doc, score }, idx) => {
                const isSelected = idx < topK && step >= 3;
                return (
                  <div
                    key={doc.id}
                    className={`rounded-lg border p-2.5 transition-all ${
                      isSelected
                        ? 'border-emerald-500 bg-emerald-50/60 dark:bg-emerald-950/30 ring-1 ring-emerald-400'
                        : 'border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/40'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-white">
                        <FileText className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span>{doc.title}</span>
                      </div>
                      <span
                        className={`font-mono text-xs font-bold px-2 py-0.5 rounded ${
                          step >= 2
                            ? isSelected
                              ? 'bg-emerald-600 text-white'
                              : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200'
                            : 'opacity-30'
                        }`}
                      >
                        cos = {step >= 2 ? score.toFixed(3) : '---'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">{doc.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Comparison: Without RAG vs With Grounded RAG */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-xl border border-rose-200 dark:border-rose-800 bg-rose-50/50 dark:bg-rose-950/20 p-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-700 dark:text-rose-300 mb-2">
              <AlertTriangle className="w-4 h-4" />
              <span>Without RAG (Standalone LLM Memory)</span>
            </div>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {query.noRagAnswer}
            </p>
          </div>

          <div
            className={`rounded-xl border-2 p-4 transition-all ${
              step >= 4
                ? 'border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/30 shadow-sm'
                : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 opacity-70'
            }`}
          >
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300 mb-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>With RAG (Grounded + Cited Synthesis)</span>
            </div>
            <p className="text-sm text-slate-800 dark:text-slate-100 leading-relaxed">
              {step >= 4 ? (
                <>
                  {query.ragAnswerPrefix}{' '}
                  <span className="font-semibold text-emerald-800 dark:text-emerald-300">
                    [Sources: {retrieved.map((r) => r.doc.source).join('; ')}]
                  </span>
                </>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-slate-500">
                  <Sparkles className="w-4 h-4" />
                  Advance to Stage 5 to assemble retrieved chunks and generate the cited answer.
                </span>
              )}
            </p>
          </div>
        </div>
      </div>

      <SimControlsBar
        vizId="rag"
        stepTitle={stepInfo.title}
        stepExplanation={stepInfo.explanation}
        formulaLatex={String.raw`\text{sim}(q, d) = \frac{q \cdot d}{\|q\| \, \|d\|}, \qquad \text{Answer} = \text{LLM}\big(\text{Prompt}(q, \text{TopK}(D))\big)`}
        formulaNote="Vector similarity retrieves the most relevant chunks first, then the LLM synthesizes a grounded answer."
        expandableDeepDive="Try changing Top-K from 1 to 3! Too small a K might miss a secondary detail; too large a K fills the context window with noisy irrelevant text."
      />
    </div>
  );
};
