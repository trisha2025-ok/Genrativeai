import { computeAttentionMatrix } from './mathEngine';

export interface TransformerSentencePreset {
  id: string;
  label: string;
  text: string;
  tokens: string[];
  tokenIds: number[];
  embeddings: number[][]; // 4D toy semantic embeddings per token
  nextTokenCandidates: { token: string; prob: number }[];
}

export const TRANSFORMER_PRESETS: TransformerSentencePreset[] = [
  {
    id: 'cat-mat',
    label: 'Pronoun & Subject Binding',
    text: 'The tired cat slept on the warm',
    tokens: ['The', 'tired', 'cat', 'slept', 'on', 'the', 'warm'],
    tokenIds: [464, 10032, 3797, 13448, 319, 262, 5814],
    embeddings: [
      [0.2, 0.1, 0.8, 0.1], // The
      [0.4, 0.9, 0.2, 0.3], // tired
      [0.9, 0.8, 0.3, 0.2], // cat (animal/subject)
      [0.7, 0.6, 0.1, 0.9], // slept (action)
      [0.2, 0.2, 0.9, 0.5], // on (preposition)
      [0.2, 0.1, 0.8, 0.1], // the
      [0.5, 0.7, 0.4, 0.6], // warm (adjective)
    ],
    nextTokenCandidates: [
      { token: 'mat', prob: 0.44 },
      { token: 'rug', prob: 0.27 },
      { token: 'sofa', prob: 0.17 },
      { token: 'bed', prob: 0.09 },
      { token: 'floor', prob: 0.03 },
    ],
  },
  {
    id: 'ai-learns',
    label: 'Technical Concept Flow',
    text: 'Generative models learn patterns from training',
    tokens: ['Gener', 'ative', 'models', 'learn', 'patterns', 'from', 'training'],
    tokenIds: [8645, 876, 4981, 2193, 7572, 422, 3047],
    embeddings: [
      [0.9, 0.3, 0.4, 0.2], // Gener
      [0.8, 0.3, 0.4, 0.2], // ative
      [0.9, 0.7, 0.2, 0.4], // models
      [0.6, 0.9, 0.3, 0.8], // learn
      [0.7, 0.8, 0.5, 0.6], // patterns
      [0.2, 0.3, 0.9, 0.4], // from
      [0.6, 0.8, 0.6, 0.7], // training
    ],
    nextTokenCandidates: [
      { token: 'data', prob: 0.58 },
      { token: 'examples', prob: 0.21 },
      { token: 'sets', prob: 0.12 },
      { token: 'corpora', prob: 0.06 },
      { token: 'samples', prob: 0.03 },
    ],
  },
];

export const TRANSFORMER_STEPS = [
  {
    step: 0,
    title: 'Step 1: Raw Input Text',
    explanation:
      'A prompt is passed into the Transformer pipeline. Neural networks cannot read raw characters directly, so text must be converted to numbers.',
  },
  {
    step: 1,
    title: 'Step 2: Subword Tokenization',
    explanation:
      'The tokenizer splits text into frequent subword units (tokens) and maps each token to an integer vocabulary ID.',
  },
  {
    step: 2,
    title: 'Step 3: Token Embeddings + Positional Encoding',
    explanation:
      'Each token ID looks up a dense embedding vector, and a positional vector is added so the model knows word order (e.g., position 0 vs position 6).',
  },
  {
    step: 3,
    title: 'Step 4: Scaled Dot-Product Self-Attention',
    explanation:
      'Each token projects into Query (Q), Key (K), and Value (V) vectors. Attention weights Softmax(QK^T / √d_k) determine how strongly each word attends to earlier words.',
  },
  {
    step: 4,
    title: 'Step 5: Feed-Forward Network & Contextual Representation',
    explanation:
      'Weighted Value vectors are combined and refined by a position-wise Feed-Forward Network (MLP) with residual connections and LayerNorm.',
  },
  {
    step: 5,
    title: 'Step 6: Next-Token Probability Distribution',
    explanation:
      'The final hidden state is projected to vocabulary logits and passed through Softmax to predict probabilities for the next token.',
  },
];

export function computeTransformerState(presetId: string) {
  const preset =
    TRANSFORMER_PRESETS.find((p) => p.id === presetId) ?? TRANSFORMER_PRESETS[0];

  // Add sinusoidal-like positional offset
  const posVectors = preset.embeddings.map((emb, idx) => [
    Number((emb[0] + 0.15 * Math.sin(idx)).toFixed(2)),
    Number((emb[1] + 0.15 * Math.cos(idx)).toFixed(2)),
    Number((emb[2] + 0.12 * Math.sin(idx / 2)).toFixed(2)),
    Number((emb[3] + 0.12 * Math.cos(idx / 2)).toFixed(2)),
  ]);

  const rawAttention = computeAttentionMatrix(posVectors, posVectors);

  // Apply causal mask (decoder-style: token i cannot attend to future j > i)
  const causalAttention = rawAttention.map((row, i) => {
    const masked = row.map((w, j) => (j <= i ? w : 0));
    const sum = masked.reduce((a, b) => a + b, 0) || 1;
    return masked.map((w) => Number((w / sum).toFixed(3)));
  });

  return {
    preset,
    posVectors,
    causalAttention,
  };
}
