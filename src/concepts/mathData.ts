import { MathTopic } from '../types';

export const MATH_TOPICS: MathTopic[] = [
  {
    id: 'prob-dist',
    title: 'Probability Distributions',
    simpleExplanation:
      'A probability distribution assigns a non-negative likelihood to every possible outcome so that all probabilities add up to 1 (100%). Generative AI learns the probability distribution of realistic data.',
    formulaLatex: '\\sum_{i=1}^{V} P(x_i) = 1, \\qquad 0 \\le P(x_i) \\le 1',
    variables: [
      { symbol: 'V', meaning: 'Total number of possible outcomes (e.g., vocabulary size).' },
      { symbol: 'P(x_i)', meaning: 'Probability assigned to outcome x_i.' },
    ],
    numericalExample: {
      setup: 'Suppose a toy language model predicts 3 possible next words: "sun", "moon", "rain".',
      steps: [
        'Model assigns P("sun") = 0.60, P("moon") = 0.30, P("rain") = 0.10.',
        'Check total: 0.60 + 0.30 + 0.10 = 1.00.',
      ],
      result: 'Valid probability distribution where "sun" is 6× more likely than "rain".',
    },
    whereUsed: 'Next-token prediction in LLMs, latent Gaussian priors in VAEs and Diffusion.',
  },
  {
    id: 'cond-prob',
    title: 'Conditional Probability',
    simpleExplanation:
      'Conditional probability measures the chance of an event happening *given* that we already know some context. Prompts work because they shift conditional probabilities!',
    formulaLatex: 'P(A \\mid B) = \\frac{P(A, B)}{P(B)}',
    variables: [
      { symbol: 'P(A | B)', meaning: 'Probability of output A given context/prompt B.' },
      { symbol: 'P(A, B)', meaning: 'Joint probability of both A and B occurring together.' },
      { symbol: 'P(B)', meaning: 'Probability of context B alone (P(B) > 0).' },
    ],
    numericalExample: {
      setup: 'Overall probability of the word "Python" is 0.02, while "coding in Python" occurs with joint probability 0.015 and "coding in" occurs with probability 0.03.',
      steps: [
        'Compute P("Python" | "coding in") = 0.015 / 0.03.',
        '= 0.50 (50%).',
      ],
      result: 'Conditioning on "coding in" boosts P("Python") from 2% to 50%.',
    },
    whereUsed: 'Autoregressive text generation P(x_t | x_1…x_{t-1}) and text-conditioned Diffusion.',
  },
  {
    id: 'loss-functions',
    title: 'Loss Functions (MSE & Objective Error)',
    simpleExplanation:
      'A loss function is a single score measuring how wrong a model’s prediction is compared to the real target. Training means making this loss as small as possible.',
    formulaLatex: '\\mathcal{L}_{\\text{MSE}} = \\frac{1}{N} \\sum_{i=1}^{N} (y_i - \\hat{y}_i)^2',
    variables: [
      { symbol: 'N', meaning: 'Number of pixels, dimensions, or samples.' },
      { symbol: 'y_i', meaning: 'True ground-truth value.' },
      { symbol: '\\hat{y}_i', meaning: 'Model’s predicted value.' },
    ],
    numericalExample: {
      setup: 'A Diffusion model predicts 3 noise values [0.2, -0.5, 0.9] while true noise is [0.1, -0.3, 0.7].',
      steps: [
        'Squared errors: (0.1 - 0.2)² = 0.01, (-0.3 - (-0.5))² = 0.04, (0.7 - 0.9)² = 0.04.',
        'Average: (0.01 + 0.04 + 0.04) / 3 = 0.09 / 3 = 0.03.',
      ],
      result: 'MSE Loss = 0.03.',
    },
    whereUsed: 'VAE reconstruction loss, Diffusion noise-prediction loss, regression tasks.',
  },
  {
    id: 'cross-entropy',
    title: 'Cross-Entropy Loss',
    simpleExplanation:
      'Cross-entropy penalizes a language model when it gives low probability to the actual correct next word. Confident wrong predictions receive huge penalties!',
    formulaLatex: '\\mathcal{L}_{\\text{CE}} = -\\sum_{i=1}^{V} y_i \\ln(p_i) = -\\ln(p_{\\text{target}})',
    variables: [
      { symbol: 'y_i', meaning: '1 for the true next token, 0 for all others (one-hot).' },
      { symbol: 'p_{\\text{target}}', meaning: 'Probability predicted by the model for the true token.' },
    ],
    numericalExample: {
      setup: 'True next token is "Paris". Compare Model A (p = 0.90) vs Model B (p = 0.10).',
      steps: [
        'Model A loss = -ln(0.90) ≈ 0.105 (tiny penalty).',
        'Model B loss = -ln(0.10) ≈ 2.303 (over 21× larger penalty!).',
      ],
      result: 'Cross-entropy strongly pushes weights toward assigning high probability to true tokens.',
    },
    whereUsed: 'Pre-training and Instruction Tuning of every LLM (GPT, Llama, Claude, Gemini).',
  },
  {
    id: 'kl-divergence',
    title: 'KL Divergence (Kullback–Leibler)',
    simpleExplanation:
      'KL divergence measures how much one probability distribution Q differs from a target distribution P. Notice it is asymmetric: KL(P||Q) ≠ KL(Q||P).',
    formulaLatex: 'D_{\\text{KL}}(P \\parallel Q) = \\sum_{x} P(x) \\ln\\left(\\frac{P(x)}{Q(x)}\\right)',
    variables: [
      { symbol: 'P(x)', meaning: 'Reference or true distribution.' },
      { symbol: 'Q(x)', meaning: 'Approximating or learned distribution.' },
    ],
    numericalExample: {
      setup: 'Compare 2-outcome P = [0.8, 0.2] and Q = [0.5, 0.5].',
      steps: [
        'Term 1: 0.8 × ln(0.8 / 0.5) = 0.8 × 0.470 = 0.376.',
        'Term 2: 0.2 × ln(0.2 / 0.5) = 0.2 × (-0.916) = -0.183.',
        'Sum: 0.376 - 0.183 = 0.193 nats.',
      ],
      result: 'KL(P || Q) ≈ 0.193 (if P = Q, KL = 0).',
    },
    whereUsed: 'VAE latent regularization, RLHF/DPO policy-drift penalty, Model Distillation.',
  },
  {
    id: 'gradient-descent',
    title: 'Gradient Descent',
    simpleExplanation:
      'Gradient descent is an iterative optimization rule that nudges model weights downhill along the negative slope (gradient) of the loss landscape to reduce error.',
    formulaLatex: '\\theta_{\\text{new}} = \\theta_{\\text{old}} - \\eta \\nabla_\\theta \\mathcal{L}(\\theta)',
    variables: [
      { symbol: '\\theta', meaning: 'Model parameter (weight or bias).' },
      { symbol: '\\eta', meaning: 'Learning rate (step size, e.g., 0.01 or 3e-4).' },
      { symbol: '\\nabla_\\theta \\mathcal{L}', meaning: 'Gradient: slope telling which way increases loss.' },
    ],
    numericalExample: {
      setup: 'Suppose weight θ = 2.0, gradient ∂L/∂θ = 0.50, and learning rate η = 0.10.',
      steps: [
        'Update = 0.10 × 0.50 = 0.05.',
        'θ_new = 2.0 - 0.05 = 1.95.',
      ],
      result: 'Weight steps downhill from 2.00 to 1.95, lowering loss.',
    },
    whereUsed: 'Training and fine-tuning all neural Generative AI models (via Adam/AdamW).',
  },
  {
    id: 'backpropagation',
    title: 'Backpropagation (Chain Rule)',
    simpleExplanation:
      'Backpropagation applies the calculus chain rule backward from the output loss through every layer so each weight knows how much it contributed to the error.',
    formulaLatex: '\\frac{\\partial \\mathcal{L}}{\\partial w} = \\frac{\\partial \\mathcal{L}}{\\partial y} \\cdot \\frac{\\partial y}{\\partial z} \\cdot \\frac{\\partial z}{\\partial w}',
    variables: [
      { symbol: '\\partial \\mathcal{L} / \\partial y', meaning: 'How sensitive the loss is to layer output y.' },
      { symbol: '\\partial y / \\partial z', meaning: 'Derivative of activation function.' },
      { symbol: '\\partial z / \\partial w', meaning: 'Input value multiplied by weight w.' },
    ],
    numericalExample: {
      setup: 'Single linear neuron z = w·x with x = 3, w = 2 -> z = 6, loss L = (z - 5)² = 1.',
      steps: [
        '∂L/∂z = 2(z - 5) = 2(6 - 5) = 2.',
        '∂z/∂w = x = 3.',
        '∂L/∂w = 2 × 3 = 6.',
      ],
      result: 'Gradient ∂L/∂w = 6 tells Gradient Descent to decrease w.',
    },
    whereUsed: 'Computes gradients in GANs, VAEs (via reparameterization), Transformers, and Diffusion U-Nets.',
  },
  {
    id: 'attention-calc',
    title: 'Scaled Dot-Product Attention',
    simpleExplanation:
      'Attention lets every word score how relevant every other word is, normalize those scores into weights summing to 1, and mix their Value vectors accordingly.',
    formulaLatex: '\\text{Attention}(Q,K,V) = \\text{softmax}\\left(\\frac{QK^T}{\\sqrt{d_k}}\\right)V',
    variables: [
      { symbol: 'Q', meaning: 'Query matrix (what the current token is looking for).' },
      { symbol: 'K', meaning: 'Key matrix (what each token offers to match against).' },
      { symbol: 'V', meaning: 'Value matrix (actual information passed forward).' },
      { symbol: 'd_k', meaning: 'Dimension of each Query/Key vector (prevents huge dot products).' },
    ],
    numericalExample: {
      setup: 'd_k = 4 (√d_k = 2). Query q = [1, 1, 0, 0]; Keys k₁ = [1, 0, 0, 0], k₂ = [1, 1, 0, 0]; Values v₁ = [10, 0], v₂ = [0, 10].',
      steps: [
        'Scaled scores: q·k₁/2 = 1/2 = 0.50; q·k₂/2 = 2/2 = 1.00.',
        'Softmax([0.50, 1.00]) = [0.378, 0.622].',
        'Output = 0.378×[10, 0] + 0.622×[0, 10] = [3.78, 6.22].',
      ],
      result: 'Contextual vector [3.78, 6.22] pulls 62.2% from the stronger match k₂.',
    },
    whereUsed: 'Self-attention and cross-attention in LLMs, Vision Transformers, and Stable Diffusion.',
  },
  {
    id: 'softmax',
    title: 'Softmax Function',
    simpleExplanation:
      'Softmax turns any list of raw positive/negative scores (logits) into clean probabilities between 0 and 1 that sum to 1, amplifying the largest score.',
    formulaLatex: '\\text{softmax}(z_i) = \\frac{e^{z_i}}{\\sum_{j=1}^{V} e^{z_j}}',
    variables: [
      { symbol: 'z_i', meaning: 'Raw unnormalized logit score for option i.' },
      { symbol: 'e^{z_i}', meaning: 'Exponential function ensuring positivity.' },
    ],
    numericalExample: {
      setup: 'Logits z = [2.0, 1.0, 0.0].',
      steps: [
        'Exponentials: e² ≈ 7.389, e¹ ≈ 2.718, e⁰ = 1.000.',
        'Sum = 7.389 + 2.718 + 1.000 = 11.107.',
        'Probabilities: [7.389/11.107, 2.718/11.107, 1/11.107] ≈ [0.665, 0.245, 0.090].',
      ],
      result: 'Probabilities = [66.5%, 24.5%, 9.0%] (sum = 100%).',
    },
    whereUsed: 'Final token prediction layer of LLMs and inside every Attention head.',
  },
  {
    id: 'embeddings',
    title: 'Vector Embeddings',
    simpleExplanation:
      'An embedding represents a word, sentence, or image as coordinates in a continuous multi-dimensional space where similar concepts sit near each other.',
    formulaLatex: 'e(w) = W_E \\cdot \\text{one\\_hot}(w) \\in \\mathbb{R}^d',
    variables: [
      { symbol: 'W_E', meaning: 'Learned embedding lookup matrix of size V × d.' },
      { symbol: 'd', meaning: 'Embedding dimension (e.g., 384, 768, or 4096).' },
    ],
    numericalExample: {
      setup: 'Toy 3D semantic space [Animal, Royal, Tech]:',
      steps: [
        'e("king") = [0.10, 0.95, 0.05]',
        'e("queen") = [0.10, 0.94, 0.05]',
        'e("laptop") = [0.02, 0.05, 0.98]',
      ],
      result: '"king" and "queen" sit almost at the same point, far from "laptop".',
    },
    whereUsed: 'LLM input layers, RAG document indexing, Semantic Search.',
  },
  {
    id: 'cosine-sim',
    title: 'Cosine Similarity',
    simpleExplanation:
      'Cosine similarity measures the angle between two embedding vectors: +1 means pointing in the exact same direction (identical meaning), 0 means unrelated, -1 means opposite.',
    formulaLatex: '\\text{cosine}(A, B) = \\frac{A \\cdot B}{\\|A\\| \\, \\|B\\|} = \\frac{\\sum_{i=1}^{d} A_i B_i}{\\sqrt{\\sum A_i^2}\\sqrt{\\sum B_i^2}}',
    variables: [
      { symbol: 'A \\cdot B', meaning: 'Dot product summing element-wise multiplications.' },
      { symbol: '\\|A\\|, \\|B\\|', meaning: 'Euclidean magnitudes (lengths) of vectors A and B.' },
    ],
    numericalExample: {
      setup: 'Query A = [3, 4] and Document B = [6, 8].',
      steps: [
        'Dot product A·B = 3×6 + 4×8 = 18 + 32 = 50.',
        '||A|| = √(3²+4²) = 5; ||B|| = √(6²+8²) = 10.',
        'Cosine = 50 / (5 × 10) = 50 / 50 = 1.00.',
      ],
      result: 'Cosine similarity = 1.00 (same direction regardless of document length!).',
    },
    whereUsed: 'Vector search in RAG pipelines and semantic similarity benchmarks.',
  },
  {
    id: 'sampling-prob',
    title: 'Temperature & Sampling Probability',
    simpleExplanation:
      'Temperature T adjusts how steep or flat the Softmax distribution is before picking the next token, controlling randomness vs determinism.',
    formulaLatex: 'P_T(x_i) = \\frac{\\exp(z_i / T)}{\\sum_j \\exp(z_j / T)}',
    variables: [
      { symbol: 'z_i', meaning: 'Raw logit for token i.' },
      { symbol: 'T', meaning: 'Temperature (> 0). T < 1 sharpens; T > 1 flattens.' },
    ],
    numericalExample: {
      setup: 'Logits z = [2.0, 0.0] with T = 0.5 vs T = 2.0.',
      steps: [
        'At T=0.5: scaled = [4.0, 0.0] -> Softmax = [e⁴/(e⁴+1), 1/(e⁴+1)] = [0.982, 0.018].',
        'At T=2.0: scaled = [1.0, 0.0] -> Softmax = [e¹/(e¹+1), 1/(e¹+1)] = [0.731, 0.269].',
      ],
      result: 'Lower T makes choice nearly deterministic (98.2%); higher T raises variety (26.9% for option 2).',
    },
    whereUsed: 'All autoregressive LLM generation (combined with Top-K and Top-P).',
  },
  {
    id: 'latent-space',
    title: 'Latent Space',
    simpleExplanation:
      'Latent space is a compact hidden coordinate system where high-level features (shape, style, lighting, topic) are encoded as smooth numbers instead of raw pixels.',
    formulaLatex: 'z = E(x) \\in \\mathbb{R}^d \\; (d \\ll D), \\qquad \\hat{x} = D(z) \\in \\mathbb{R}^D',
    variables: [
      { symbol: 'x \\in \\mathbb{R}^D', meaning: 'High-dimensional raw data (e.g., 512×512×3 = 786,432 pixels).' },
      { symbol: 'z \\in \\mathbb{R}^d', meaning: 'Compressed latent code (e.g., 64×64×4 = 16,384 numbers).' },
      { symbol: 'E, D', meaning: 'Encoder and Decoder networks.' },
    ],
    numericalExample: {
      setup: 'Stable Diffusion’s VAE compresses a 512×512×3 RGB image into a 64×64×4 latent tensor.',
      steps: [
        'Raw pixel values D = 512 × 512 × 3 = 786,432.',
        'Latent values d = 64 × 64 × 4 = 16,384.',
        'Compression ratio = 786,432 / 16,384 = 48×.',
      ],
      result: '48× smaller representation makes iterative diffusion 48× lighter to compute!',
    },
    whereUsed: 'VAEs, GANs (StyleGAN W-space), and Latent Diffusion (Stable Diffusion).',
  },
];
