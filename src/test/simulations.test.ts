import { describe, expect, it } from 'vitest';
import {
  applySamplingFilters,
  computeAttentionMatrix,
  cosineSimilarity,
  crossEntropyLoss,
  klDivergenceGaussian,
  softmax,
} from '../simulations/mathEngine';
import {
  GAN_STEPS,
  generatorDistributionPdf,
  realDistributionPdf,
} from '../simulations/ganSimulation';
import { computeVaeMetrics, decodeVaeGrid } from '../simulations/vaeSimulation';
import { computeTransformerState } from '../simulations/transformerSimulation';
import { getDiffusionGridAtStep } from '../simulations/diffusionSimulation';
import { runRagRetrieval } from '../simulations/ragSimulation';
import { simulatePromptEngineering } from '../simulations/promptSimulation';

describe('Math Engine & Deterministic Simulations', () => {
  it('computes valid softmax probabilities summing to 1', () => {
    const probs = softmax([2.0, 1.0, 0.0], 1.0);
    const sum = probs.reduce((a, b) => a + b, 0);
    expect(sum).toBeCloseTo(1.0, 5);
    expect(probs[0]).toBeGreaterThan(probs[1]);
    expect(probs[1]).toBeGreaterThan(probs[2]);
  });

  it('applies Top-K and Top-P sampling filters and renormalizes kept tokens', () => {
    const logits = [
      { token: 'a', logit: 4.0 },
      { token: 'b', logit: 2.0 },
      { token: 'c', logit: 0.5 },
      { token: 'd', logit: -1.0 },
    ];
    const filtered = applySamplingFilters(logits, 1.0, 2, 0.99);
    const kept = filtered.filter((f) => f.kept);
    expect(kept).toHaveLength(2);
    const sum = kept.reduce((acc, item) => acc + item.prob, 0);
    expect(sum).toBeCloseTo(1.0, 5);
  });

  it('computes exact cosine similarity, KL divergence, and cross-entropy', () => {
    expect(cosineSimilarity([3, 4], [6, 8])).toBeCloseTo(1.0, 5);
    expect(cosineSimilarity([1, 0], [0, 1])).toBeCloseTo(0.0, 5);
    expect(klDivergenceGaussian([0], [1])).toBeCloseTo(0.0, 5);
    expect(crossEntropyLoss([0.9, 0.1], 0)).toBeLessThan(
      crossEntropyLoss([0.9, 0.1], 1)
    );
  });

  it('computes scaled dot-product attention with rows summing to 1', () => {
    const matrix = computeAttentionMatrix(
      [
        [1, 0],
        [0, 1],
      ],
      [
        [1, 0],
        [0, 1],
      ]
    );
    expect(matrix).toHaveLength(2);
    expect(matrix[0][0] + matrix[0][1]).toBeCloseTo(1.0, 5);
    expect(matrix[0][0]).toBeGreaterThan(matrix[0][1]);
  });

  it('converges GAN distribution closer to real distribution at final step', () => {
    const earlyDiff = Math.abs(
      realDistributionPdf(0.65) - generatorDistributionPdf(0.65, GAN_STEPS[0])
    );
    const finalDiff = Math.abs(
      realDistributionPdf(0.65) -
        generatorDistributionPdf(0.65, GAN_STEPS[GAN_STEPS.length - 1])
    );
    expect(finalDiff).toBeLessThan(earlyDiff);
  });

  it('produces 8x8 VAE reconstructions and non-negative losses', () => {
    const grid = decodeVaeGrid(0.35, -0.25);
    expect(grid).toHaveLength(8);
    expect(grid[0]).toHaveLength(8);
    const metrics = computeVaeMetrics(0.35, -0.25);
    expect(metrics.reconstructionLoss).toBeCloseTo(0, 4);
    expect(metrics.klLoss).toBeGreaterThanOrEqual(0);
  });

  it('applies causal mask in Transformer simulation (future weights are 0)', () => {
    const { causalAttention } = computeTransformerState('cat-mat');
    expect(causalAttention[0][1]).toBe(0);
    expect(causalAttention[2][4]).toBe(0);
    const row2Sum = causalAttention[2].reduce((a, b) => a + b, 0);
    expect(row2Sum).toBeCloseTo(1.0, 2);
  });

  it('creates 16x16 Diffusion grids across forward and reverse steps', () => {
    const clean = getDiffusionGridAtStep('mountain', 0);
    const denoised = getDiffusionGridAtStep('mountain', 6);
    expect(clean).toHaveLength(16);
    expect(clean[0]).toHaveLength(16);
    expect(denoised).toHaveLength(16);
  });

  it('ranks RAG documents descending by cosine similarity and returns Top-K', () => {
    const res = runRagRetrieval('rag-hallucination', 2);
    expect(res.retrieved).toHaveLength(2);
    expect(res.scored[0].score).toBeGreaterThanOrEqual(res.scored[1].score);
    expect(res.retrieved[0].doc.id).toBe('doc-1');
  });

  it('increases Prompt Clarity Score when Prompt Engineering blocks are enabled', () => {
    const weak = simulatePromptEngineering({
      role: false,
      context: false,
      constraints: false,
      fewShot: false,
      format: false,
    });
    const strong = simulatePromptEngineering({
      role: true,
      context: true,
      constraints: true,
      fewShot: true,
      format: true,
    });
    expect(strong.clarityScore).toBeGreaterThan(weak.clarityScore);
    expect(strong.clarityScore).toBe(100);
  });
});
