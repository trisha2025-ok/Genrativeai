import { ComparisonTableData, FaqItem, RevisionItem } from '../types';

export const COMPARISON_TABLES: ComparisonTableData[] = [
  {
    id: 'ai-ml-dl-genai',
    title: 'Traditional AI vs Machine Learning vs Deep Learning vs Generative AI',
    subtitle: 'How the four nested layers of Artificial Intelligence differ in rules, learning, and output',
    columns: ['Dimension', 'Traditional AI', 'Machine Learning (ML)', 'Deep Learning (DL)', 'Generative AI'],
    rows: [
      ['Core Mechanism', 'Hand-written IF–THEN rules & search', 'Statistical algorithms learn from features', 'Multi-layer neural networks learn features', 'Deep generative models learn P(X) or P(X|Y)'],
      ['Feature Engineering', 'Manual domain rules', 'Manual feature extraction', 'Automatic hierarchical features', 'Automatic end-to-end representations'],
      ['Primary Output', 'Rule-based decision / move', 'Label, score, or forecast', 'Complex classification / detection', 'New text, images, audio, video, or code'],
      ['Example', 'Rule-based chess / expert tax logic', 'Random Forest loan risk scorer', 'CNN tumor detector', 'ChatGPT, Stable Diffusion, Sora'],
    ],
    keyTakeaway: 'Every Generative AI model uses Deep Learning -> ML -> AI, but not all AI or ML models are generative.',
  },
  {
    id: 'genai-vs-discriminative',
    title: 'Generative AI vs Discriminative AI',
    subtitle: 'Creating new data distributions vs drawing boundaries between known classes',
    columns: ['Aspect', 'Generative AI', 'Discriminative AI'],
    rows: [
      ['Probability Modeled', 'Joint P(X, Y) or P(X | Y) or P(X)', 'Conditional P(Y | X)'],
      ['Main Goal', 'Generate new realistic samples', 'Classify or predict labels for existing inputs'],
      ['Question Answered', '"What does a realistic example look like?"', '"Which category does this input belong to?"'],
      ['Typical Architectures', 'GPT, Diffusion, GAN, VAE', 'Logistic Regression, SVM, ResNet classifier, BERT classifier'],
      ['Example Output', 'Synthesizes a brand-new cat photo', 'Outputs label "Cat (0.97)"'],
    ],
    keyTakeaway: 'Use Discriminative AI to judge or label; use Generative AI to synthesize or converse.',
  },
  {
    id: 'gan-vae-diffusion',
    title: 'GAN vs VAE vs Diffusion Models',
    subtitle: 'Comparing the three classic visual/continuous generative model families',
    columns: ['Property', 'GAN', 'VAE', 'Diffusion Model'],
    rows: [
      ['Training Mechanism', 'Minimax game (Generator vs Discriminator)', 'Encoder–Decoder minimizing Reconstruction + KL', 'Learn to reverse gradual Gaussian noise addition'],
      ['Training Stability', 'Harder (risk of mode collapse)', 'Very stable', 'Very stable'],
      ['Sample Quality', 'Sharp & crisp', 'Smooth, often slightly soft/blurry', 'State-of-the-art sharp & diverse'],
      ['Generation Speed', 'Very fast (1 forward pass)', 'Very fast (1 decoder pass)', 'Slower (15–50 denoising steps)'],
      ['Latent Space', 'Random noise z (no native encoder)', 'Smooth continuous Gaussian (μ, σ)', 'Iterative noise-to-signal trajectory'],
    ],
    keyTakeaway: 'VAEs give great latent compression, GANs give single-pass speed, and Diffusion gives top visual quality and text control.',
  },
  {
    id: 'gpt-bert-t5',
    title: 'GPT vs BERT vs T5',
    subtitle: 'The three architectural flavors of the Transformer family',
    columns: ['Aspect', 'GPT (Decoder-Only)', 'BERT (Encoder-Only)', 'T5 (Encoder-Decoder)'],
    rows: [
      ['Attention Direction', 'Causal (left-to-right masked)', 'Bidirectional (sees full context)', 'Bidirectional Encoder + Causal Decoder'],
      ['Pre-training Objective', 'Next-Token Prediction', 'Masked Language Modeling (fill in [MASK])', 'Span Corruption (Text-to-Text)'],
      ['Best Suited For', 'Open-ended generation, chat, coding', 'Classification, NER, search embeddings', 'Translation, structured summarization'],
      ['Inference Style', 'Autoregressive token loop', 'Single parallel encoding pass', 'Encode once, decode autoregressively'],
    ],
    keyTakeaway: 'BERT understands and embeds; GPT generates fluently; T5 transforms sequence A into sequence B.',
  },
  {
    id: 'finetuning-vs-rag',
    title: 'Fine-Tuning vs Retrieval-Augmented Generation (RAG)',
    subtitle: 'Changing model weights vs connecting external live knowledge',
    columns: ['Criterion', 'Fine-Tuning / LoRA', 'RAG'],
    rows: [
      ['What Changes?', 'Model weights θ are updated', 'Weights stay frozen; prompt gets retrieved chunks'],
      ['Best For', 'Teaching style, tone, format, or specialized jargon', 'Fresh facts, private docs, verifiable citations'],
      ['Data Freshness', 'Static as of last training run', 'Real-time (update vector DB anytime)'],
      ['Hallucination Control', 'Moderate (still relies on weight memory)', 'High (grounded in cited source chunks)'],
      ['Compute Cost', 'Requires GPU training runs', 'Low setup (embedding + vector index)'],
    ],
    keyTakeaway: 'Use RAG for *what the model knows*; use Fine-Tuning for *how the model behaves*; combine both in enterprise apps.',
  },
  {
    id: 'zero-one-few-shot',
    title: 'Zero-Shot vs One-Shot vs Few-Shot Learning',
    subtitle: 'How many demonstrations are included inside the prompt',
    columns: ['Method', 'Examples in Prompt', 'Token Cost', 'Best Use Case'],
    rows: [
      ['Zero-Shot', '0 examples (instruction only)', 'Lowest', 'Simple, well-known tasks like summarizing or basic Q&A'],
      ['One-Shot', '1 input–output example', 'Low', 'Clarifying a single strict format or naming convention'],
      ['Few-Shot', '2–8 diverse examples', 'Moderate', 'Nuanced classification, edge-case rules, or custom schemas'],
    ],
    keyTakeaway: 'Start Zero-Shot for simplicity; add One-Shot or Few-Shot examples whenever formatting or edge cases slip.',
  },
  {
    id: 'traditional-vs-semantic',
    title: 'Traditional Keyword Search vs Semantic Search',
    subtitle: 'Matching exact character strings vs matching conceptual meaning vectors',
    columns: ['Feature', 'Traditional Search (BM25 / SQL LIKE)', 'Semantic Search (Embeddings + Vector DB)'],
    rows: [
      ['Matching Basis', 'Exact words / stemmed tokens', 'Cosine similarity between dense meaning vectors'],
      ['Synonym Handling', 'Misses unless manually listed', 'Naturally matches ("car" ↔ "automobile")'],
      ['Exact IDs / Codes', 'Excellent ("ERR_4042")', 'Can blur rare alphanumeric codes'],
      ['Best Practice', 'Use for exact SKUs, names, citations', 'Combine both in Hybrid Search for RAG'],
    ],
    keyTakeaway: 'Hybrid Search pairs keyword precision with semantic understanding.',
  },
  {
    id: 'llm-vs-foundation',
    title: 'Large Language Model (LLM) vs Foundation Model',
    subtitle: 'Scope of modalities and architectural generality',
    columns: ['Dimension', 'Foundation Model', 'Large Language Model (LLM)'],
    rows: [
      ['Definition', 'Any large base model pre-trained on broad data for many downstream tasks', 'A Foundation Model specialized primarily in text & code tokens'],
      ['Modalities', 'Text, Vision, Audio, Video, Robotics, Molecules', 'Primarily text (though modern LLMs often add vision/audio)'],
      ['Examples', 'CLIP, Stable Diffusion, Whisper, Gemini, GPT-4', 'Llama 3, Mistral, GPT-3.5, DeepSeek'],
    ],
    keyTakeaway: 'All LLMs are Foundation Models, whereas Foundation Models also include vision, audio, and multimodal bases.',
  },
  {
    id: 'agents-vs-chatbots',
    title: 'AI Agents vs Traditional Chatbots',
    subtitle: 'Single-turn passive replies vs autonomous tool-using goal loops',
    columns: ['Aspect', 'Traditional Chatbot', 'AI Agent'],
    rows: [
      ['Execution Flow', 'Single Request -> Single Reply', 'Plan -> Call Tool -> Observe -> Iterate'],
      ['External Tools', 'None (or fixed hardcoded menu)', 'Calculators, code runners, APIs, databases, browsers'],
      ['Autonomy', 'Passive (waits for each user prompt)', 'Decomposes multi-step goals and self-corrects errors'],
      ['Risk Profile', 'Low operational risk (text only)', 'Requires sandboxing and approval gates for write actions'],
    ],
    keyTakeaway: 'A chatbot talks about the answer; an AI agent uses tools and verification loops to get the work done.',
  },
];

export const REVISION_GLOSSARY: RevisionItem[] = [
  {
    id: 'rev-1',
    term: 'Token',
    definition: 'A subword chunk of text mapped to an integer ID for neural processing (~0.75 English words on average).',
    keyPoint: 'Token limits govern both context window size and API cost.',
  },
  {
    id: 'rev-2',
    term: 'Self-Attention',
    definition: 'Mechanism letting every token weigh the relevance of other tokens via Query–Key dot products.',
    keyPoint: 'Enables parallel training and captures long-range context.',
  },
  {
    id: 'rev-3',
    term: 'Latent Space',
    definition: 'Compressed lower-dimensional space capturing essential features rather than raw pixels.',
    keyPoint: 'Makes VAE interpolation and Latent Diffusion fast and smooth.',
  },
  {
    id: 'rev-4',
    term: 'Hallucination',
    definition: 'Fluent, confident AI output that is factually false or unsupported by evidence.',
    keyPoint: 'Mitigated via RAG citations, tool verification, and human review.',
  },
  {
    id: 'rev-5',
    term: 'LoRA',
    definition: 'Low-Rank Adaptation: freezes base weights and trains tiny A·B matrices.',
    keyPoint: 'Cuts fine-tuning VRAM by >80% with zero merged inference overhead.',
  },
  {
    id: 'rev-6',
    term: 'Temperature',
    definition: 'Logit divisor T controlling randomness before Softmax sampling.',
    keyPoint: 'Low T = factual/deterministic; High T = creative/diverse.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Does a Generative AI model memorize a database of answers and copy-paste them?',
    answer:
      'No. Models compress statistical patterns from training data into billions of numerical weights and generate each output fresh token by token (or denoising step by step). However, duplicate training text can occasionally cause unintended memorization.',
  },
  {
    question: 'When should I use RAG instead of Fine-Tuning?',
    answer:
      'Use RAG when your model needs up-to-date facts, private documents, or clickable citations. Use Fine-Tuning (like LoRA) when you want to change the model’s tone, formatting style, or specialized domain syntax.',
  },
  {
    question: 'Why are the simulations in this playground deterministic local algorithms instead of live LLMs?',
    answer:
      'This academic playground runs 100% offline in your browser with zero backend or API keys. Its purpose is to expose the exact internal math—attention weights, noise schedules, cosine similarity, and KL divergence—so you understand how real models work under the hood.',
  },
  {
    question: 'Can GANs, VAEs, and Diffusion models all generate images?',
    answer:
      'Yes! GANs generate sharp images in one pass via adversarial training, VAEs encode/decode through a smooth probabilistic latent space, and Diffusion models iteratively remove noise for top fidelity and text control.',
  },
  {
    question: 'What is the difference between RLHF and DPO?',
    answer:
      'Both align LLMs to human preferences. RLHF trains a separate Reward Model and uses PPO reinforcement learning, while DPO skips the Reward Model and optimizes directly on (preferred, rejected) pairs.',
  },
];
