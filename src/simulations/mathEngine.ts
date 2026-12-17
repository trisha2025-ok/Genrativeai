/**
 * Pure deterministic mathematical helpers for Generative AI educational simulations.
 * No external APIs or runtime network calls.
 */

export function softmax(logits: number[], temperature = 1.0): number[] {
  const t = Math.max(0.05, temperature);
  const scaled = logits.map((v) => v / t);
  const maxVal = Math.max(...scaled);
  const exps = scaled.map((v) => Math.exp(v - maxVal));
  const sum = exps.reduce((acc, v) => acc + v, 0);
  return exps.map((v) => v / sum);
}

export interface TokenProb {
  token: string;
  logit: number;
  prob: number;
  kept: boolean;
}

export function applySamplingFilters(
  items: { token: string; logit: number }[],
  temperature: number,
  topK: number,
  topP: number
): TokenProb[] {
  const probs = softmax(
    items.map((i) => i.logit),
    temperature
  );

  const combined = items.map((item, idx) => ({
    token: item.token,
    logit: item.logit,
    prob: probs[idx],
    kept: false,
  }));

  // Sort descending by probability
  combined.sort((a, b) => b.prob - a.prob);

  const kLimit = Math.max(1, Math.min(topK, combined.length));
  let cumProb = 0;

  for (let i = 0; i < combined.length; i++) {
    if (i < kLimit) {
      if (i === 0 || cumProb < topP) {
        combined[i].kept = true;
        cumProb += combined[i].prob;
      }
    }
  }

  // Renormalize kept probabilities for display
  const keptSum = combined
    .filter((c) => c.kept)
    .reduce((acc, c) => acc + c.prob, 0);

  return combined.map((c) => ({
    ...c,
    prob: c.kept && keptSum > 0 ? c.prob / keptSum : 0,
  }));
}

export function cosineSimilarity(a: number[], b: number[]): number {
  if (a.length !== b.length || a.length === 0) return 0;
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  if (normA === 0 || normB === 0) return 0;
  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}

export function klDivergenceGaussian(mu: number[], sigma: number[]): number {
  let total = 0;
  for (let i = 0; i < mu.length; i++) {
    const s = Math.max(0.05, sigma[i]);
    const s2 = s * s;
    total += 0.5 * (mu[i] * mu[i] + s2 - Math.log(s2) - 1);
  }
  return total;
}

export function crossEntropyLoss(probs: number[], targetIdx: number): number {
  const p = Math.max(1e-9, probs[targetIdx] ?? 1e-9);
  return -Math.log(p);
}

export function computeAttentionMatrix(
  queries: number[][],
  keys: number[][]
): number[][] {
  const dk = queries[0]?.length || 1;
  const scale = Math.sqrt(dk);
  return queries.map((q) => {
    const scores = keys.map((k) => {
      let dot = 0;
      for (let i = 0; i < q.length; i++) {
        dot += q[i] * k[i];
      }
      return dot / scale;
    });
    return softmax(scores, 1.0);
  });
}

export function mulberry32(seed: number): () => number {
  let t = seed >>> 0;
  return function () {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}
