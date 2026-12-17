import { klDivergenceGaussian } from './mathEngine';

export interface VaeStepInfo {
  step: number;
  title: string;
  subtitle: string;
  explanation: string;
  activeStage: 'input' | 'encoder' | 'latent' | 'decoder' | 'output';
}

export const VAE_STEPS: VaeStepInfo[] = [
  {
    step: 0,
    title: 'Step 1: Input Image Grid x',
    subtitle: 'Original 8x8 visual pattern',
    explanation:
      'An input observation x (here an 8x8 grayscale pattern) is flattened and passed into the Encoder neural network.',
    activeStage: 'input',
  },
  {
    step: 1,
    title: 'Step 2: Encoder Maps Input to Distribution Parameters (μ, σ)',
    subtitle: 'Probabilistic compression instead of a single point',
    explanation:
      'Unlike a standard autoencoder that outputs one fixed vector, a VAE Encoder outputs a mean vector μ and standard deviation vector σ defining a Gaussian distribution in latent space.',
    activeStage: 'encoder',
  },
  {
    step: 2,
    title: 'Step 3: Reparameterization Trick z = μ + σ ⊙ ε',
    subtitle: 'Differentiable sampling from latent space',
    explanation:
      'Random noise ε ~ N(0, I) is sampled separately and combined via z = μ + σ ⊙ ε. This allows backpropagation gradients to flow smoothly through μ and σ.',
    activeStage: 'latent',
  },
  {
    step: 3,
    title: 'Step 4: Decoder Reconstructs Output x̂',
    subtitle: 'Generating structured data from latent sample z',
    explanation:
      'The Decoder expands the 2D latent vector z back into an 8x8 pattern x̂. Move the z₁ and z₂ sliders to see how smooth latent space interpolation morphs shapes!',
    activeStage: 'decoder',
  },
  {
    step: 4,
    title: 'Step 5: Evaluate ELBO Loss (Reconstruction + KL Divergence)',
    subtitle: 'Balancing accuracy with a smooth latent space',
    explanation:
      'Total loss combines Reconstruction Loss (how close x̂ is to x) and KL Divergence (keeping q(z|x) close to standard normal N(0, I) so nearby z values decode cleanly).',
    activeStage: 'output',
  },
];

// Generate an 8x8 grayscale pattern from latent coordinates (z1, z2) in [-1.5, 1.5]
export function decodeVaeGrid(z1: number, z2: number): number[][] {
  const grid: number[][] = [];
  const normZ1 = (z1 + 1.5) / 3; // 0..1 (controls ring vs cross blend)
  const normZ2 = (z2 + 1.5) / 3; // 0..1 (controls scale/tilt)

  for (let r = 0; r < 8; r++) {
    const row: number[] = [];
    for (let c = 0; c < 8; c++) {
      const dx = c - 3.5;
      const dy = r - 3.5;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const radius = 1.6 + normZ2 * 1.4;
      const ring = Math.exp(-Math.pow(dist - radius, 2) / 0.8);
      const cross =
        Math.exp(-Math.pow(dx, 2) / (0.6 + normZ2 * 0.5)) * 0.85 +
        Math.exp(-Math.pow(dy, 2) / (0.6 + normZ2 * 0.5)) * 0.85;
      const val = Math.min(1, Math.max(0, (1 - normZ1) * ring + normZ1 * Math.min(1, cross)));
      row.push(Number(val.toFixed(2)));
    }
    grid.push(row);
  }
  return grid;
}

export const REFERENCE_VAE_INPUT: number[][] = decodeVaeGrid(0.35, -0.25);

export function computeVaeMetrics(z1: number, z2: number) {
  const mu = [z1 * 0.85, z2 * 0.85];
  const sigma = [0.42 + Math.abs(z1) * 0.12, 0.42 + Math.abs(z2) * 0.12];
  const epsilon = [0.18, -0.14];
  const sampledZ = [mu[0] + sigma[0] * epsilon[0], mu[1] + sigma[1] * epsilon[1]];
  const reconstructed = decodeVaeGrid(z1, z2);

  let mse = 0;
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const diff = REFERENCE_VAE_INPUT[r][c] - reconstructed[r][c];
      mse += diff * diff;
    }
  }
  mse /= 64;
  const kl = klDivergenceGaussian(mu, sigma);

  return {
    mu,
    sigma,
    epsilon,
    sampledZ,
    reconstructed,
    reconstructionLoss: Number(mse.toFixed(4)),
    klLoss: Number(kl.toFixed(4)),
    totalLoss: Number((mse + 0.15 * kl).toFixed(4)),
  };
}
