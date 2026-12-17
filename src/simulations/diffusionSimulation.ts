import { mulberry32 } from './mathEngine';

export type DiffusionTargetId = 'mountain' | 'digit' | 'waveform';

export interface DiffusionStepInfo {
  step: number;
  phase: 'forward' | 'reverse';
  timestepLabel: string;
  alphaBar: number;
  noiseLevel: number;
  title: string;
  explanation: string;
}

export const DIFFUSION_STEPS: DiffusionStepInfo[] = [
  {
    step: 0,
    phase: 'forward',
    timestepLabel: 't = 0 (Clean x₀)',
    alphaBar: 1.0,
    noiseLevel: 0.0,
    title: 'Step 1: Clean Target Representation (t = 0)',
    explanation:
      'We start with a clean 16x16 structured visual pattern x₀. During training, diffusion learns how images degrade into noise so it can reverse that process.',
  },
  {
    step: 1,
    phase: 'forward',
    timestepLabel: 't = 300 (Light Noise)',
    alphaBar: 0.65,
    noiseLevel: 0.59,
    title: 'Step 2: Forward Diffusion Adds Controlled Noise',
    explanation:
      'A small amount of Gaussian noise ε is mixed into x₀ via x_t = √(ᾱ_t)x₀ + √(1 - ᾱ_t)ε. Fine edges soften, but the overall structure remains recognizable.',
  },
  {
    step: 2,
    phase: 'forward',
    timestepLabel: 't = 700 (Heavy Noise)',
    alphaBar: 0.18,
    noiseLevel: 0.91,
    title: 'Step 3: Signal Fades Under Noise Schedule',
    explanation:
      'As t grows larger, ᾱ_t shrinks toward zero. Most pixels are dominated by random static, leaving only faint outlines of the original signal.',
  },
  {
    step: 3,
    phase: 'forward',
    timestepLabel: 't = 1000 (Pure Noise x_T)',
    alphaBar: 0.0,
    noiseLevel: 1.0,
    title: 'Step 4: Pure Isotropic Gaussian Noise (t = T)',
    explanation:
      'At t = T, the image is indistinguishable from pure random noise N(0, I). Generation at inference time begins right here from random noise!',
  },
  {
    step: 4,
    phase: 'reverse',
    timestepLabel: 't = 650 (Coarse Denoising)',
    alphaBar: 0.35,
    noiseLevel: 0.8,
    title: 'Step 5: Reverse Diffusion — Coarse Structure Emerges',
    explanation:
      'A U-Net or Diffusion Transformer predicts the noise ε̂_θ(x_t, t) guided by the text prompt embedding and subtracts a fraction of it, revealing global shapes.',
  },
  {
    step: 5,
    phase: 'reverse',
    timestepLabel: 't = 250 (Detail Refinement)',
    alphaBar: 0.78,
    noiseLevel: 0.47,
    title: 'Step 6: Reverse Diffusion — Sharpening Edges',
    explanation:
      'Successive denoising iterations remove medium-frequency static and refine boundaries, contrast, and textures.',
  },
  {
    step: 6,
    phase: 'reverse',
    timestepLabel: 't = 0 (Generated x̂₀)',
    alphaBar: 0.99,
    noiseLevel: 0.05,
    title: 'Step 7: Clean Generated Output (t = 0)',
    explanation:
      'After the final denoising step, the latent representation is decoded into a crisp, coherent generated image matching the prompt.',
  },
];

export function buildTargetPattern(target: DiffusionTargetId): number[][] {
  const grid: number[][] = Array.from({ length: 16 }, () => Array(16).fill(0.08));

  if (target === 'mountain') {
    for (let r = 0; r < 16; r++) {
      for (let c = 0; c < 16; c++) {
        // Sky gradient
        let v = 0.15 + (15 - r) * 0.02;
        // Peak 1
        const h1 = 14 - Math.abs(c - 5) * 1.45;
        // Peak 2
        const h2 = 12 - Math.abs(c - 11) * 1.3;
        const mountainTop = 16 - Math.max(h1, h2);
        if (r >= mountainTop) {
          v = r < mountainTop + 2 ? 0.95 : 0.48 + (r - mountainTop) * 0.03;
        }
        // Sun
        const distSun = Math.hypot(c - 12, r - 3);
        if (distSun < 1.8) v = 0.98;
        grid[r][c] = Math.min(1, Math.max(0, v));
      }
    }
  } else if (target === 'digit') {
    // Stylized digit "3"
    for (let r = 2; r <= 13; r++) {
      for (let c = 4; c <= 11; c++) {
        const isTop = r === 2 || r === 3;
        const isMid = r === 7 || r === 8;
        const isBot = r === 12 || r === 13;
        const isRight = c === 10 || c === 11;
        if (isTop || isMid || isBot || isRight) {
          grid[r][c] = 0.95;
        }
      }
    }
  } else {
    // Audio waveform
    for (let c = 0; c < 16; c++) {
      const amp = Math.round(2 + 5 * Math.abs(Math.sin(c * 0.65)));
      for (let r = 8 - amp; r <= 8 + amp; r++) {
        if (r >= 0 && r < 16) {
          grid[r][c] = 0.9 - Math.abs(r - 8) * 0.08;
        }
      }
    }
  }
  return grid;
}

export function getDiffusionGridAtStep(
  target: DiffusionTargetId,
  stepIdx: number
): number[][] {
  const clean = buildTargetPattern(target);
  const info = DIFFUSION_STEPS[stepIdx] ?? DIFFUSION_STEPS[0];
  const rand = mulberry32(42 + target.length * 100);
  const sqrtAlpha = Math.sqrt(info.alphaBar);
  const sqrtOneMinusAlpha = Math.sqrt(1 - info.alphaBar);

  return clean.map((row) =>
    row.map((px) => {
      const eps = rand(); // deterministic noise in [0,1]
      const val = sqrtAlpha * px + sqrtOneMinusAlpha * eps;
      return Number(Math.min(1, Math.max(0, val)).toFixed(2));
    })
  );
}
