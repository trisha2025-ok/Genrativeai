export interface GanStepData {
  step: number;
  title: string;
  subtitle: string;
  explanation: string;
  epoch: number;
  generatorMean: number;
  generatorSpread: number;
  dRealScore: number;
  dFakeScore: number;
  gLoss: number;
  dLoss: number;
  activeStage: 'noise' | 'generator' | 'discriminator' | 'loss' | 'update' | 'equilibrium';
}

export const GAN_STEPS: GanStepData[] = [
  {
    step: 0,
    title: 'Step 1: Sample Random Latent Noise (z)',
    subtitle: 'Input prior z ~ N(0, 1)',
    explanation:
      'Training starts with random Gaussian noise vector z. At epoch 1, the Generator has untrained random weights and produces outputs far from the real data distribution.',
    epoch: 1,
    generatorMean: -0.9,
    generatorSpread: 1.35,
    dRealScore: 0.94,
    dFakeScore: 0.08,
    gLoss: 2.53,
    dLoss: 0.14,
    activeStage: 'noise',
  },
  {
    step: 1,
    title: 'Step 2: Generator Creates Synthetic Samples G(z)',
    subtitle: 'Forward pass through Generator network',
    explanation:
      'The Generator maps latent vector z into the data space, producing candidate samples G(z). Early samples are noisy and miss the two peaks of the real target distribution.',
    epoch: 5,
    generatorMean: -0.45,
    generatorSpread: 1.1,
    dRealScore: 0.89,
    dFakeScore: 0.16,
    gLoss: 1.83,
    dLoss: 0.29,
    activeStage: 'generator',
  },
  {
    step: 2,
    title: 'Step 3: Discriminator Evaluates Real vs Fake',
    subtitle: 'Binary classifier outputs D(x) and D(G(z))',
    explanation:
      'The Discriminator receives both real training samples x and fake samples G(z). It predicts the probability that each input came from the real dataset.',
    epoch: 15,
    generatorMean: -0.1,
    generatorSpread: 0.92,
    dRealScore: 0.81,
    dFakeScore: 0.27,
    gLoss: 1.31,
    dLoss: 0.52,
    activeStage: 'discriminator',
  },
  {
    step: 3,
    title: 'Step 4: Adversarial Loss & Gradient Feedback',
    subtitle: 'Minimax game updates both networks',
    explanation:
      'Discriminator loss pushes D(x) -> 1 and D(G(z)) -> 0. Generator loss pushes D(G(z)) -> 1, sending gradients backward through D into G to shift synthetic samples toward real data.',
    epoch: 30,
    generatorMean: 0.15,
    generatorSpread: 0.78,
    dRealScore: 0.68,
    dFakeScore: 0.36,
    gLoss: 1.02,
    dLoss: 0.83,
    activeStage: 'loss',
  },
  {
    step: 4,
    title: 'Step 5: Generator Matches Real Data Modes',
    subtitle: 'Synthetic distribution aligns with real peaks',
    explanation:
      'After dozens of adversarial updates, the Generator learns the shape and structure of the real distribution. The Discriminator now struggles to distinguish fake from real.',
    epoch: 60,
    generatorMean: 0.04,
    generatorSpread: 0.62,
    dRealScore: 0.56,
    dFakeScore: 0.45,
    gLoss: 0.8,
    dLoss: 1.18,
    activeStage: 'update',
  },
  {
    step: 5,
    title: 'Step 6: Near Nash Equilibrium (D ≈ 0.5)',
    subtitle: 'Optimal adversarial balance',
    explanation:
      'At equilibrium, p_g(x) closely approximates p_data(x). Because synthetic and real samples look identical, the Discriminator outputs ~0.50 (pure guess) for both.',
    epoch: 100,
    generatorMean: 0.0,
    generatorSpread: 0.55,
    dRealScore: 0.51,
    dFakeScore: 0.49,
    gLoss: 0.71,
    dLoss: 1.37,
    activeStage: 'equilibrium',
  },
];

export function realDistributionPdf(x: number): number {
  // Bimodal target distribution: 0.55 * N(-0.6, 0.28) + 0.45 * N(0.65, 0.28)
  const g1 = Math.exp(-0.5 * Math.pow((x + 0.6) / 0.28, 2)) / (0.28 * Math.sqrt(2 * Math.PI));
  const g2 = Math.exp(-0.5 * Math.pow((x - 0.65) / 0.28, 2)) / (0.28 * Math.sqrt(2 * Math.PI));
  return 0.55 * g1 + 0.45 * g2;
}

export function generatorDistributionPdf(x: number, stepData: GanStepData): number {
  // Morphs from wide unimodal noise to bimodal target as step increases
  const alpha = stepData.step / 5;
  const noisePdf =
    Math.exp(-0.5 * Math.pow((x - stepData.generatorMean) / stepData.generatorSpread, 2)) /
    (stepData.generatorSpread * Math.sqrt(2 * Math.PI));
  const targetPdf = realDistributionPdf(x);
  return (1 - alpha) * noisePdf + alpha * targetPdf;
}
