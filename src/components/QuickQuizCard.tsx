import React, { useState } from 'react';
import { Award, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';

interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIdx: number;
  explanation: string;
}

const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'Which mathematical property distinguishes a Generative model from a Discriminative model?',
    options: [
      'Generative models only work on text, while discriminative models work on images',
      'Generative models learn P(X) or P(X|Y) to synthesize new samples, while discriminative models learn boundaries P(Y|X)',
      'Discriminative models always require Reinforcement Learning',
      'Generative models never use neural networks',
    ],
    correctIdx: 1,
    explanation:
      'Discriminative models learn decision boundaries P(Y|X) for labeling, whereas Generative models learn the underlying data distribution so new realistic examples can be sampled.',
  },
  {
    id: 'q2',
    question: 'Why does a Variational Autoencoder (VAE) use the Reparameterization Trick (z = μ + σ ⊙ ε)?',
    options: [
      'To encrypt latent vectors for cloud privacy',
      'To make random sampling differentiable so backpropagation gradients flow through μ and σ',
      'To remove the need for a Decoder network',
      'To convert RGB images directly into text tokens',
    ],
    correctIdx: 1,
    explanation:
      'Backpropagation cannot pass gradients directly through a random sampling node; rewriting z = μ + σ ⊙ ε isolates randomness in ε so μ and σ can be trained by gradient descent.',
  },
  {
    id: 'q3',
    question: 'When should you choose RAG over Fine-Tuning (LoRA)?',
    options: [
      'When you need real-time updated facts, private documents, and source citations',
      'When you want to permanently teach the model a concise formatting style without adding retrieval',
      'When you have no documents to search',
      'When you want to compress model weights to 4-bit integers',
    ],
    correctIdx: 0,
    explanation:
      'RAG injects fresh retrieved chunks at query time with citations, whereas Fine-Tuning / LoRA adapts model behavior, tone, or specialized syntax inside weights.',
  },
  {
    id: 'q4',
    question: 'What happens in an LLM when you lower Temperature from T = 1.5 to T = 0.2?',
    options: [
      'The context window doubles in size',
      'Token probabilities sharpen around the highest-scoring logits, making output more focused and deterministic',
      'The model switches from Transformer to GAN architecture',
      'All punctuation tokens are removed',
    ],
    correctIdx: 1,
    explanation:
      'Dividing logits by a smaller T exaggerates differences before Softmax, concentrating probability mass on the top candidates.',
  },
  {
    id: 'q5',
    question: 'In a Diffusion model like Stable Diffusion, what does the U-Net / DiT predict at each reverse step?',
    options: [
      'The next English word token',
      'The noise component ε̂_θ(x_t, t, prompt) to subtract from the noisy latent',
      'The Discriminator binary fake probability',
      'The BPE vocabulary ID',
    ],
    correctIdx: 1,
    explanation:
      'Reverse diffusion iteratively predicts and removes noise from a compressed latent tensor conditioned on the text prompt, before the VAE decoder produces RGB pixels.',
  },
];

export const QuickQuizCard: React.FC = () => {
  const [qIdx, setQIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [answeredCount, setAnsweredCount] = useState(0);

  const q = QUIZ_QUESTIONS[qIdx];
  const isAnswered = selected !== null;
  const isCorrect = selected === q.correctIdx;

  const chooseOption = (idx: number) => {
    if (isAnswered) return;
    setSelected(idx);
    setAnsweredCount((c) => c + 1);
    if (idx === q.correctIdx) {
      setScore((s) => s + 1);
    }
  };

  const nextQuestion = () => {
    setSelected(null);
    setQIdx((prev) => (prev + 1) % QUIZ_QUESTIONS.length);
  };

  const resetQuiz = () => {
    setQIdx(0);
    setSelected(null);
    setScore(0);
    setAnsweredCount(0);
  };

  return (
    <div className="rounded-2xl border-2 border-indigo-200 dark:border-indigo-800 bg-gradient-to-br from-indigo-50/70 via-white to-sky-50/70 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950/30 p-5 space-y-4 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Award className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
            Quick Self-Check Quiz ({qIdx + 1}/{QUIZ_QUESTIONS.length})
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-indigo-100 dark:bg-indigo-900/60 px-3 py-0.5 text-xs font-mono font-bold text-indigo-800 dark:text-indigo-200">
            Score: {score}/{answeredCount}
          </span>
          <button
            type="button"
            onClick={resetQuiz}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-2.5 py-1 text-xs font-semibold hover:bg-slate-50"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      <div className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
        {q.question}
      </div>

      <div className="grid grid-cols-1 gap-2">
        {q.options.map((opt, idx) => {
          const picked = selected === idx;
          const right = idx === q.correctIdx;
          let style =
            'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-sky-400';
          if (isAnswered) {
            if (right) {
              style =
                'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-100';
            } else if (picked) {
              style =
                'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-950 dark:text-rose-100';
            } else {
              style = 'border-slate-200 dark:border-slate-800 opacity-60';
            }
          }

          return (
            <button
              key={idx}
              type="button"
              onClick={() => chooseOption(idx)}
              disabled={isAnswered}
              className={`text-left rounded-xl border-2 px-3.5 py-2.5 text-xs sm:text-sm font-medium transition-all flex items-center justify-between gap-2 ${style}`}
            >
              <span>
                <strong className="font-mono mr-2">{String.fromCharCode(65 + idx)}.</strong>
                {opt}
              </span>
              {isAnswered && right && (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              )}
              {isAnswered && picked && !right && (
                <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
              )}
            </button>
          );
        })}
      </div>

      {isAnswered && (
        <div
          className={`rounded-xl border p-3.5 text-xs sm:text-sm animate-fade-slide-up flex flex-wrap items-center justify-between gap-3 ${
            isCorrect
              ? 'border-emerald-300 bg-emerald-50/80 dark:border-emerald-800 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-100'
              : 'border-amber-300 bg-amber-50/80 dark:border-amber-800 dark:bg-amber-950/30 text-amber-900 dark:text-amber-100'
          }`}
        >
          <p className="flex-1 min-w-[220px]">
            <strong>{isCorrect ? 'Correct! ' : 'Concept Note: '}</strong>
            {q.explanation}
          </p>
          <button
            type="button"
            onClick={nextQuestion}
            className="rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-1.5 text-xs font-bold shrink-0"
          >
            Next Question
          </button>
        </div>
      )}
    </div>
  );
};
