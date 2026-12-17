import { ArchitectureTopic } from '../types';

export const ARCHITECTURES_DATA: ArchitectureTopic[] = [
  {
    id: 'gan-family',
    family: 'GANs',
    title: 'Generative Adversarial Networks (GANs)',
    definition:
      'A two-network game where a Generator creates synthetic samples from random noise and a Discriminator tries to tell real samples apart from fake ones.',
    what: 'GANs frame generative modeling as a minimax competition between two neural networks: the Generator (G) and the Discriminator (D).',
    why: 'Early models struggled to generate sharp, crisp images because pixel-wise MSE averaged blurry possibilities. Adversarial feedback pushes G to produce realistic sharp details.',
    how: [
      'Generator (G): Takes random latent noise z ~ N(0, I) and maps it to a fake sample G(z).',
      'Discriminator (D): Binary classifier receiving real x and fake G(z), outputting probability D(·) ∈ [0, 1] that input is real.',
      'Adversarial Training Loop: First freeze G and train D to maximize log D(x) + log(1 - D(G(z))). Then freeze D and train G to fool D (maximize log D(G(z))).',
      'At Nash Equilibrium, G(z) matches the real data distribution and D outputs ≈ 0.50 everywhere.',
    ],
    where: 'Super-resolution, unpaired image-to-image translation, synthetic data augmentation, and photorealistic face synthesis.',
    formulaLatex:
      '\\min_G \\max_D V(D, G) = \\mathbb{E}_{x \\sim p_{\\text{data}}}[\\log D(x)] + \\mathbb{E}_{z \\sim p_z}[\\log(1 - D(G(z)))]',
    formulaExplanation:
      'D maximizes the log-probability of correctly labeling real data x as 1 and fake G(z) as 0; G minimizes log(1 - D(G(z))) to make D mistake fake samples for real.',
    numericalExample:
      'Suppose for one batch D(x) = 0.80 and D(G(z)) = 0.25. D’s objective score = ln(0.80) + ln(1 - 0.25) = -0.223 + (-0.288) = -0.511. Generator loss = -ln(0.25) = 1.386, pushing G to raise D(G(z)) closer to 0.50+.',
    applications: ['Face & art synthesis', 'Image super-resolution (ESRGAN)', 'Domain translation (day-to-night)'],
    advantages: [
      'Produces sharp, vivid textures without explicit likelihood formulas.',
      'Single forward pass through G generates samples rapidly.',
    ],
    limitations: [
      'Mode collapse (G produces only a few favorite outputs repeatedly).',
      'Unstable training requiring careful balance between G and D.',
    ],
    comparisonNote:
      'Compared to VAEs (which use explicit reconstruction + KL loss and can be blurrier), GANs yield sharper images but lack a direct encoder or stable likelihood.',
    variants: [
      {
        name: 'DCGAN (Deep Convolutional GAN)',
        summary: 'Replaces fully connected layers with strided/transposed convolutions and BatchNorm for stable image synthesis.',
      },
      {
        name: 'Conditional GAN (cGAN)',
        summary: 'Feeds a class label or condition y into both G(z, y) and D(x, y) so users control what category is generated.',
      },
      {
        name: 'CycleGAN',
        summary: 'Translates between two domains (e.g., horses ↔ zebras, summer ↔ winter) without paired images using cycle-consistency loss.',
      },
      {
        name: 'StyleGAN',
        summary: 'Uses a mapping network and AdaIN style injection at multiple resolutions to separately control coarse pose and fine skin/hair details.',
      },
    ],
    diagram: {
      title: 'GAN Adversarial Architecture',
      caption: 'Generator and Discriminator compete and improve together',
      nodes: [
        { id: '1', label: 'Latent Noise z', sublabel: 'z ~ N(0, I)', tone: 'slate' },
        { id: '2', label: 'Generator (G)', sublabel: 'Creates Fake G(z)', tone: 'sky' },
        { id: '3', label: 'Discriminator (D)', sublabel: 'Real x vs Fake G(z)', tone: 'purple' },
        { id: '4', label: 'Adversarial Loss', sublabel: 'Updates D then G', tone: 'emerald' },
      ],
      cycleLabel: 'Gradient feedback flows back from D to improve G',
    },
    linkedVisualizer: 'gan',
  },
  {
    id: 'vae-family',
    family: 'VAEs',
    title: 'Variational Autoencoders (VAEs)',
    definition:
      'A probabilistic encoder-decoder architecture that compresses data into a smooth, continuous Gaussian latent space from which new variations can be decoded.',
    what: 'A VAE learns both an inference Encoder q_φ(z|x) and a generative Decoder p_θ(x|z) trained jointly via the Evidence Lower Bound (ELBO).',
    why: 'Standard autoencoders map inputs to isolated arbitrary points, leaving "dead gaps" in latent space. VAEs force the latent space to follow a smooth normal distribution N(0, I) so any sampled point decodes cleanly.',
    how: [
      'Encoder: Maps input x to two vectors: mean μ and standard deviation σ (or log-variance).',
      'Latent Space: Represents compressed features as probability distributions rather than fixed points.',
      'Reparameterization Trick: Sample ε ~ N(0, I) and compute z = μ + σ ⊙ ε so gradients can backpropagate through μ and σ.',
      'Decoder: Reconstructs x̂ from z.',
      'Loss = Reconstruction Loss (accuracy of x̂ vs x) + KL Divergence (regularizes q(z|x) toward N(0, I)).',
    ],
    where: 'Anomaly detection, smooth latent interpolation, molecular design, and as the latent compressor inside Stable Diffusion (LDM).',
    formulaLatex:
      '\\mathcal{L}_{\\text{VAE}} = \\underbrace{\\|x - \\hat{x}\\|^2}_{\\text{Reconstruction Loss}} + \\beta \\cdot \\underbrace{\\frac{1}{2}\\sum_{j=1}^{d}\\left(\\mu_j^2 + \\sigma_j^2 - \\ln(\\sigma_j^2) - 1\\right)}_{\\text{KL Divergence } D_{\\text{KL}}(q(z|x)\\,\\|\\,\\mathcal{N}(0,I))}',
    formulaExplanation:
      'Reconstruction loss keeps decoded images accurate; KL divergence prevents the encoder from hiding inputs in tiny isolated pockets.',
    numericalExample:
      'For 1D latent μ = 0.5, σ = 0.8 and noise ε = 0.25: z = 0.5 + 0.8×0.25 = 0.70. KL = 0.5×(0.5² + 0.8² - ln(0.64) - 1) = 0.5×(0.25 + 0.64 + 0.446 - 1) = 0.168.',
    applications: ['Latent image compression (SD VAE)', 'Industrial anomaly detection', 'Drug/molecule latent search'],
    advantages: [
      'Smooth, continuous latent space ideal for interpolation.',
      'Stable, non-adversarial training with meaningful ELBO tracking.',
    ],
    limitations: [
      'Pure VAEs often produce slightly softer/blurrier images than GANs or Diffusion.',
    ],
    comparisonNote:
      'Unlike GANs, VAEs include an explicit Encoder for fast latent inference and never suffer from adversarial oscillation.',
    diagram: {
      title: 'VAE Architecture & Reparameterization',
      caption: 'Input -> (μ, σ) -> z = μ + σ⊙ε -> Decoder -> x̂',
      nodes: [
        { id: '1', label: 'Input x', tone: 'slate' },
        { id: '2', label: 'Encoder q(z|x)', sublabel: 'Outputs μ and σ', tone: 'sky' },
        { id: '3', label: 'Latent Sample z', sublabel: 'z = μ + σ ⊙ ε', tone: 'amber' },
        { id: '4', label: 'Decoder p(x|z)', sublabel: 'Reconstructed x̂', tone: 'emerald' },
      ],
    },
    linkedVisualizer: 'vae',
  },
  {
    id: 'transformer-family',
    family: 'Transformers',
    title: 'Transformer Architecture (Self-Attention, GPT, BERT, T5)',
    definition:
      'A sequence architecture built around Multi-Head Self-Attention and Feed-Forward layers that processes all tokens in parallel and models long-range relationships directly.',
    what: 'Introduced in "Attention Is All You Need" (2017), Transformers replace sequential recurrence (RNN/LSTM) with parallel attention over token embeddings and positional encodings.',
    why: 'RNNs processed words one by one, forgetting distant context and bottlenecking GPU parallelization. Self-attention connects any two tokens in one step.',
    how: [
      'Tokenization & Embeddings: Split text into subword tokens and map IDs to dense vectors.',
      'Positional Encoding: Add sinusoidal or rotary (RoPE) position signals so order is preserved.',
      'Self-Attention: Project each token into Query (Q), Key (K), Value (V); compute Softmax(QK^T / √d_k) V.',
      'Multi-Head Attention: Run multiple attention heads in parallel to capture grammar, pronouns, and semantics simultaneously.',
      'Feed-Forward Layers (MLP) + Residual Connections + LayerNorm refine token representations.',
      'Three major variants: Encoder-only (BERT for understanding/classification), Decoder-only (GPT for generation), Encoder-Decoder (T5 for translation/summarization).',
    ],
    where: 'Virtually all modern LLMs, code models, speech models (Whisper), Vision Transformers (ViT), and Diffusion Transformers (DiT).',
    formulaLatex:
      '\\text{Attention}(Q, K, V) = \\text{softmax}\\left(\\frac{QK^T}{\\sqrt{d_k}}\\right)V',
    formulaExplanation:
      'Q·K^T measures compatibility between tokens; dividing by √d_k keeps dot products stable before Softmax turns them into weights summing to 1.',
    numericalExample:
      'Suppose d_k = 4 (so √d_k = 2). If token "cat" has Q=[1,1,0,0] and keys K₁=[1,0,0,0], K₂=[1,1,0,0]: raw scores = [1/2, 2/2] = [0.5, 1.0]. Softmax([0.5, 1.0]) = [0.378, 0.622], giving 62.2% attention weight to K₂.',
    applications: ['ChatGPT/Claude/Gemini LLMs', 'BERT semantic search & NER', 'T5 translation & summarization'],
    advantages: [
      'Parallelizable across GPUs during training.',
      'Captures long-range dependencies across thousands of tokens.',
    ],
    limitations: [
      'Standard self-attention scales quadratically O(n²) with sequence length n.',
    ],
    comparisonNote:
      'GPT uses causal (masked) Decoder blocks for next-token generation; BERT uses bidirectional Encoder blocks for masked token understanding; T5 pairs both Encoder and Decoder.',
    variants: [
      {
        name: 'GPT (Decoder-Only)',
        summary: 'Causal attention mask ensures tokens only attend leftward; optimized for autoregressive generation.',
      },
      {
        name: 'BERT (Encoder-Only)',
        summary: 'Bidirectional self-attention trained with Masked Language Modeling; ideal for classification, NER, and embeddings.',
      },
      {
        name: 'T5 (Encoder-Decoder)',
        summary: 'Frames every NLP task as text-to-text using bidirectional source encoding and autoregressive target decoding.',
      },
    ],
    diagram: {
      title: 'Transformer Block Pipeline',
      caption: 'Tokens -> Embeddings + Position -> Multi-Head Attention -> FFN -> Logits',
      nodes: [
        { id: '1', label: 'Tokens + Position', tone: 'slate' },
        { id: '2', label: 'Multi-Head Self-Attention', sublabel: 'Q, K, V Weights', tone: 'sky' },
        { id: '3', label: 'Feed-Forward (MLP)', sublabel: 'Residual + Norm', tone: 'purple' },
        { id: '4', label: 'Linear + Softmax', sublabel: 'Next-Token Probs', tone: 'emerald' },
      ],
    },
    linkedVisualizer: 'transformer',
  },
  {
    id: 'diffusion-family',
    family: 'Diffusion Models',
    title: 'Diffusion & Latent Diffusion Models (Stable Diffusion)',
    definition:
      'Generative models that learn to reverse a gradual noise-corruption process, turning pure random static into crisp, prompt-guided images, audio, or video.',
    what: 'Diffusion models define a Markov chain of forward noise addition followed by a learned reverse denoising process.',
    why: 'Diffusion models avoid GAN mode collapse and produce remarkably high-fidelity, diverse visual synthesis conditioned smoothly on text prompts.',
    how: [
      'Forward Diffusion: Gradually add small Gaussian noise over T steps until image x₀ becomes pure noise x_T.',
      'Denoising Training: Train a U-Net or DiT ε_θ(x_t, t, prompt) to predict the noise that was added at step t.',
      'Reverse Diffusion (Inference): Start from pure noise x_T and subtract predicted noise iteratively from t = T down to 0.',
      'Latent Diffusion (Stable Diffusion): Runs diffusion inside a compact VAE latent space (e.g., 64×64 instead of 512×512 pixels) guided by CLIP/T5 text cross-attention, making it ~40× faster.',
    ],
    where: 'Stable Diffusion, Midjourney, DALL-E, FLUX, Sora, and Suno/audio synthesis.',
    formulaLatex:
      'x_t = \\sqrt{\\bar{\\alpha}_t}\\,x_0 + \\sqrt{1 - \\bar{\\alpha}_t}\\,\\epsilon, \\quad \\mathcal{L}_{\\text{simple}} = \\mathbb{E}_{t, x_0, \\epsilon}\\big[\\|\\epsilon - \\epsilon_\\theta(x_t, t, c)\\|^2\\big]',
    formulaExplanation:
      'ᾱ_t controls how much clean signal x₀ remains versus Gaussian noise ε. The network minimizes the squared difference between true noise ε and predicted noise ε_θ.',
    numericalExample:
      'Suppose pixel intensity x₀ = 0.80, noise ε = -0.20, and at step t=300 we have ᾱ_t = 0.64. Then √ᾱ_t = 0.8 and √(1-0.64) = 0.6, giving x_t = 0.8(0.80) + 0.6(-0.20) = 0.64 - 0.12 = 0.52.',
    applications: ['Text-to-image synthesis', 'Inpainting & outpainting', 'Video & 3D generation'],
    advantages: [
      'State-of-the-art visual diversity and prompt adherence.',
      'Stable training objective (simple noise MSE).',
    ],
    limitations: [
      'Requires multiple iterative denoising steps (slower than single-pass GANs).',
    ],
    comparisonNote:
      'Diffusion trades single-step speed for far higher stability and compositionality than GANs, and far sharper detail than standalone VAEs.',
    diagram: {
      title: 'Latent Diffusion (Stable Diffusion) Pipeline',
      caption: 'Forward adds noise; Reverse denoises in VAE latent space guided by text',
      nodes: [
        { id: '1', label: 'Pure Noise Latent z_T', tone: 'slate' },
        { id: '2', label: 'Text Prompt (CLIP)', tone: 'amber' },
        { id: '3', label: 'U-Net / DiT Denoiser', sublabel: 'T Iterative Steps', tone: 'purple' },
        { id: '4', label: 'VAE Decoder -> RGB', tone: 'emerald' },
      ],
    },
    linkedVisualizer: 'diffusion',
  },
  {
    id: 'autoregressive-family',
    family: 'Autoregressive Models',
    title: 'Autoregressive Models (GPT-Style Sequential Generation)',
    definition:
      'Models that factorize the joint probability of a sequence into a chain of conditional next-element predictions: each new token depends on all previous tokens.',
    what: 'An autoregressive model predicts one unit at a time (word token, audio codec token, or pixel) and appends it to its own input for the next step.',
    why: 'Factorizing complex high-dimensional sequences into step-by-step conditional probabilities makes training exact likelihood models simple and scalable.',
    how: [
      'Chain Rule Factorization: P(x₁, x₂, …, x_n) = ∏ P(x_t | x₁, …, x_{t-1}).',
      'Compute vocabulary logits at step t using causal masking so future tokens are hidden.',
      'Apply Softmax to obtain a probability distribution over all vocabulary tokens.',
      'Sample (via Greedy, Top-K, or Top-P) and append the selected token to generate step t+1.',
    ],
    where: 'GPT-4, Llama, Claude, Gemini, CodeLlama, and autoregressive music/speech token models.',
    formulaLatex:
      'P(x_1, x_2, \\dots, x_n) = \\prod_{t=1}^{n} P(x_t \\mid x_1, \\dots, x_{t-1})',
    formulaExplanation:
      'The probability of an entire sentence equals the product of predicting each token conditioned on all tokens that came before it.',
    numericalExample:
      'If P("The")=0.40, P("cat"|"The")=0.25, P("slept"|"The cat")=0.50, then P("The cat slept") = 0.40 × 0.25 × 0.50 = 0.05 (5%).',
    applications: ['Conversational LLMs', 'Code completion', 'Audio codec synthesis'],
    advantages: [
      'Exact log-likelihood training objective (cross-entropy).',
      'Scales predictably with compute and data (scaling laws).',
    ],
    limitations: [
      'Sequential token-by-token decoding limits output throughput.',
      'Early mistakes cannot easily be retroactively erased.',
    ],
    comparisonNote:
      'Unlike Diffusion (which refines the whole canvas in parallel over steps), Autoregressive models emit outputs strictly left-to-right one token at a time.',
    diagram: {
      title: 'Autoregressive Next-Token Loop',
      caption: 'Predict -> Sample -> Append -> Predict Next',
      nodes: [
        { id: '1', label: 'Context x₁…x_{t-1}', tone: 'slate' },
        { id: '2', label: 'Causal Transformer', tone: 'purple' },
        { id: '3', label: 'Probability P(x_t)', tone: 'sky' },
        { id: '4', label: 'Sample & Append x_t', tone: 'emerald' },
      ],
      cycleLabel: 'Feeds back for step t+1',
    },
    linkedVisualizer: 'transformer',
  },
  {
    id: 'other-architectures',
    family: 'Other Generative Architectures',
    title: 'Normalizing Flows, Autoregressive Image, Energy-Based & State Space Models',
    definition:
      'Four important complementary generative architectures offering invertible likelihoods, discrete visual tokens, energy landscapes, or linear-time long-sequence modeling.',
    what: 'Beyond the "Big Four" (GAN, VAE, Transformer, Diffusion), modern research blends Flows, Autoregressive Visual models, EBMs, and State Space Models (SSMs).',
    why: 'Each solves a specific bottleneck—exact invertible density (Flows), unified multimodal tokenization (AR Image), flexible constraints (EBMs), or O(n) long-context speed (SSMs).',
    how: [
      'Normalizing Flows: Chain invertible bijective layers f = f_K ∘ … ∘ f₁ to transform noise z into data x while computing exact probability via the Jacobian determinant.',
      'Autoregressive Image Models (PixelCNN / VQ-GAN + Transformer): Quantize image patches into codebook tokens and predict them sequentially like text.',
      'Energy-Based Models (EBMs): Assign low scalar energy E_θ(x) to realistic data and high energy to invalid data; sample via MCMC/Langevin dynamics.',
      'State Space Models (Mamba / S4): Maintain a compact recurrent state h_t = Ā h_{t-1} + B̄ x_t with selective gating for O(n) linear-time sequence generation.',
    ],
    where: 'Flows in audio/molecular density estimation; VQ-token AR in multimodal unified models; EBMs in protein folding/robotics; SSMs (Mamba/Jamba) in ultra-long context LLMs & genomics.',
    formulaLatex:
      '\\log p_X(x) = \\log p_Z(f^{-1}(x)) + \\log \\left|\\det \\frac{\\partial f^{-1}(x)}{\\partial x}\\right| \\qquad h_t = \\bar{A}h_{t-1} + \\bar{B}x_t',
    formulaExplanation:
      'Left: Normalizing Flow change-of-variables formula for exact likelihood. Right: State Space Model recurrence updating hidden memory h_t linearly in sequence length.',
    numericalExample:
      'If a 1D scaling flow maps x = 2z with z ~ N(0,1), then f⁻¹(x) = x/2 and |df⁻¹/dx| = 0.5. So at x=0, p_X(0) = p_Z(0) × 0.5 = 0.3989 × 0.5 ≈ 0.1995.',
    applications: ['Genomics & 1M-token sequences (Mamba)', 'Unified text+image tokenizers', 'Molecular conformation sampling (Flows/EBMs)'],
    advantages: [
      'Flows give exact invertible density; SSMs achieve O(n) speed on very long sequences.',
    ],
    limitations: [
      'Flows require restrictive invertible layers; EBMs are slow to sample; SSMs can lag Transformers on exact needle-in-haystack recall.',
    ],
    comparisonNote:
      'Hybrid models (like Jamba) combine Transformer attention layers with Mamba SSM layers to get both sharp recall and linear-time long-context efficiency.',
    variants: [
      {
        name: 'Normalizing Flows',
        summary: 'Invertible transformations with exact log-likelihood computation via Jacobian determinants.',
      },
      {
        name: 'Autoregressive Image Models',
        summary: 'Discretize images via VQ-VAE/VQ-GAN into visual tokens and generate pixel-by-pixel or patch-by-patch.',
      },
      {
        name: 'Energy-Based Models (EBMs)',
        summary: 'Model unnormalized probability P(x) ∝ exp(-E_θ(x)) by sculpting low-energy valleys around real data.',
      },
      {
        name: 'State Space Models (Mamba)',
        summary: 'Selective continuous-to-discrete state updates achieving O(n) memory and compute for long sequences.',
      },
    ],
    diagram: {
      title: 'Specialized Generative Paradigms',
      caption: 'Invertible Flows | Visual Codebooks | Energy Landscapes | Selective SSMs',
      nodes: [
        { id: '1', label: 'Normalizing Flows', sublabel: 'Exact Invertible f(z)', tone: 'sky' },
        { id: '2', label: 'AR Visual Tokens', sublabel: 'VQ Codebook Sequence', tone: 'purple' },
        { id: '3', label: 'Energy-Based', sublabel: 'Low Energy E(x)', tone: 'amber' },
        { id: '4', label: 'State Space (Mamba)', sublabel: 'O(n) Hidden State h_t', tone: 'emerald' },
      ],
    },
  },
];
