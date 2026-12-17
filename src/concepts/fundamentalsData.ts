import { ConceptTopic } from '../types';

export const FUNDAMENTALS_TOPICS: ConceptTopic[] = [
  {
    id: 'intro-ai',
    title: 'Introduction to Artificial Intelligence',
    badge: 'Core Concept',
    what: 'Artificial Intelligence (AI) is the branch of computer science focused on building machines capable of performing tasks that typically require human intelligence—such as reasoning, perceiving images, understanding language, and making decisions.',
    why: 'Humans needed automated systems that can handle huge volumes of data, spot patterns faster than manual rules allow, and assist in complex problem solving across medicine, science, education, and industry.',
    how: [
      'Define a problem or goal (e.g., diagnose a scan, translate a sentence, or play chess).',
      'Represent information as structured inputs (numbers, pixels, text tokens, or sensor readings).',
      'Use either explicit human-written logic rules or learned statistical patterns to map inputs to decisions or outputs.',
      'Evaluate performance using accuracy, error rate, or human feedback and refine the system.',
    ],
    where: 'Used in search engines, medical triage tools, navigation apps, speech assistants, fraud detection, robotics, and modern Generative AI systems.',
    example: {
      input: 'Email text: "Congratulations! Claim your urgent prize now"',
      process: 'AI checks word patterns and sender signals against spam indicators.',
      output: 'Classification: Spam (98% confidence)',
    },
    advantages: [
      'Automates repetitive cognitive tasks at scale.',
      'Processes millions of data points consistently without fatigue.',
      'Assists experts in spotting subtle patterns in data.',
    ],
    limitations: [
      'Narrow AI systems only excel at the specific task they were built for.',
      'Lacks genuine human common sense, consciousness, or lived experience.',
      'Performance depends heavily on data quality and clear problem framing.',
    ],
    diagram: {
      title: 'How an AI System Works',
      caption: 'From real-world input to intelligent action or prediction',
      nodes: [
        { id: '1', label: 'Real-World Input', sublabel: 'Text, Images, Sensors', tone: 'slate' },
        { id: '2', label: 'Representation', sublabel: 'Features / Numbers', tone: 'sky' },
        { id: '3', label: 'AI Reasoning / Model', sublabel: 'Rules or Learned Weights', tone: 'purple' },
        { id: '4', label: 'Decision / Output', sublabel: 'Label, Action, or Content', tone: 'emerald' },
      ],
    },
  },
  {
    id: 'ai-ml-dl-genai',
    title: 'Traditional AI vs Machine Learning vs Deep Learning vs Generative AI',
    badge: 'Hierarchy',
    what: 'These four terms form nested layers of capability: Traditional AI uses hand-coded rules; Machine Learning (ML) learns patterns from data; Deep Learning (DL) uses multi-layer neural networks; and Generative AI uses deep learning to create brand-new content.',
    why: 'Students often use "AI", "ML", and "Generative AI" interchangeably. Separating them clarifies whether a system follows fixed rules, predicts labels, or synthesizes new artifacts.',
    how: [
      'Traditional AI (Symbolic/Rule-Based): Programmers write explicit IF–THEN rules (e.g., chess heuristics).',
      'Machine Learning: Algorithms (like Decision Trees or Linear Regression) tune parameters from historical labeled data.',
      'Deep Learning: Stacked artificial neural networks automatically learn hierarchical features (edges -> shapes -> objects).',
      'Generative AI: Deep models (Transformers, Diffusion, GANs, VAEs) model the underlying data distribution to sample new text, images, audio, or code.',
    ],
    where: 'Traditional AI powers deterministic tax/compliance rules; ML powers credit scoring; DL powers face/object recognition; Generative AI powers chatbots, image synthesis, and coding assistants.',
    example: {
      input: 'Task: Identify vs. Create Cat Pictures',
      process: 'ML/DL classifies "Cat vs Dog"; Generative AI samples a brand-new cat picture never seen before.',
      output: 'ML: "Cat (0.96)" | GenAI: Newly synthesized cat image',
    },
    advantages: [
      'Clear progression from manual rules to automatic feature discovery to creative synthesis.',
      'Each layer builds on mathematical tools from the layer before it.',
    ],
    limitations: [
      'Deeper and generative models require far more compute, data, and energy than traditional ML.',
      'Interpretability decreases as models move from simple rules to billion-parameter neural networks.',
    ],
    diagram: {
      title: 'Nested AI Hierarchy',
      caption: 'Each inner layer is a specialized subset of the outer layer',
      nodes: [
        { id: '1', label: 'Artificial Intelligence', sublabel: 'Rules + Search + Learning', tone: 'slate' },
        { id: '2', label: 'Machine Learning', sublabel: 'Learns from Data', tone: 'sky' },
        { id: '3', label: 'Deep Learning', sublabel: 'Multi-Layer Neural Nets', tone: 'purple' },
        { id: '4', label: 'Generative AI', sublabel: 'Creates New Content', tone: 'emerald' },
      ],
    },
  },
  {
    id: 'what-is-genai',
    title: 'What is Generative AI?',
    badge: 'Foundation',
    what: 'Generative Artificial Intelligence (Generative AI) refers to AI models trained to learn the underlying statistical structure of training data so they can generate new, original-looking text, images, audio, video, or code.',
    why: 'Earlier AI systems could mostly label, sort, or forecast existing data. Generative AI unlocks content creation, natural conversation, simulation, and synthesis across creative and technical fields.',
    how: [
      'Collect a massive, diverse dataset (e.g., books, code repositories, paired images and captions).',
      'Train a deep neural network to predict missing parts—such as the next word or the noise added to an image.',
      'During inference, give the model a user prompt (conditioning signal).',
      'Iteratively sample from the learned probability distribution to build a coherent new output.',
    ],
    where: 'Drafting study guides, translating languages, generating UI mockups, summarizing research papers, assisting software engineers, and synthesizing molecules.',
    example: {
      input: 'Prompt: "Write a 3-line poem about a telescope."',
      process: 'Model predicts probable poetic words conditioned on "telescope" and "3-line poem".',
      output: 'Glass eyes open to the silent night / Gathering starlight from years ago / Turning distant dust into wonder.',
    },
    advantages: [
      'Adapts to thousands of tasks through natural language instructions.',
      'Accelerates drafting, prototyping, summarization, and brainstorming.',
    ],
    limitations: [
      'Can hallucinate plausible-sounding falsehoods.',
      'Does not verify truth unless connected to external retrieval or tools.',
    ],
    diagram: {
      title: 'Generative AI Workflow',
      caption: 'Learning patterns first, then sampling new artifacts from prompts',
      nodes: [
        { id: '1', label: 'Large Training Corpus', sublabel: 'Text / Images / Code', tone: 'slate' },
        { id: '2', label: 'Pattern Learning', sublabel: 'Learn P(x) or P(x|prompt)', tone: 'sky' },
        { id: '3', label: 'User Prompt', sublabel: 'Instruction / Seed', tone: 'amber' },
        { id: '4', label: 'Generated Content', sublabel: 'New Text, Image, Audio', tone: 'emerald' },
      ],
    },
  },
  {
    id: 'generative-model',
    title: 'What is a Generative Model?',
    badge: 'Theory',
    what: 'A Generative Model is a statistical or neural model that estimates the joint probability distribution P(X) of data—or the conditional distribution P(X | Y)—allowing you to sample new synthetic data points x_new.',
    why: 'Understanding the mathematical difference between modeling data generation versus merely drawing a boundary explains why VAEs, GANs, Autoregressive models, and Diffusion models exist.',
    how: [
      'Observe many real examples x₁, x₂, …, x_N from a target domain.',
      'Adjust neural network weights θ so the model distribution P_θ(x) assigns high probability to realistic examples and low probability to nonsense.',
      'Sample a random latent vector z or start token and transform it via the learned model into a new valid example.',
    ],
    where: 'Underpins GANs (image synthesis), VAEs (anomaly detection & latent interpolation), Diffusion (art/video), and GPT-style next-token models.',
    example: {
      input: 'Random latent noise vector z = [0.42, -0.81]',
      process: 'Trained generative decoder maps z into pixel intensities matching handwritten digit patterns.',
      output: 'A newly synthesized 28×28 image resembling the digit "7".',
    },
    advantages: [
      'Can produce unlimited novel variations.',
      'Supports simulation, data augmentation, and density estimation.',
    ],
    limitations: [
      'Harder to train and evaluate than classification accuracy.',
      'Risk of mode collapse (repeating only a few patterns) or memorized outputs.',
    ],
    diagram: {
      title: 'Sampling from a Generative Model',
      caption: 'Mapping simple noise or context into complex realistic data',
      nodes: [
        { id: '1', label: 'Latent Noise / Context', sublabel: 'z ~ N(0, I) or Prompt', tone: 'slate' },
        { id: '2', label: 'Learned Distribution P_θ(X)', sublabel: 'Neural Parameters θ', tone: 'purple' },
        { id: '3', label: 'Synthetic Sample x_new', sublabel: 'Realistic Novel Output', tone: 'emerald' },
      ],
    },
  },
  {
    id: 'foundation-model',
    title: 'What is a Foundation Model?',
    badge: 'Architecture Scale',
    what: 'A Foundation Model is a large-scale AI model pre-trained on broad, massive datasets using self-supervised learning so it can serve as a reusable base ("foundation") for many downstream tasks.',
    why: 'Before foundation models, engineers had to train a brand-new model from scratch for every single task (sentiment, translation, QA). Foundation models learn general representations once and adapt cheaply.',
    how: [
      'Pre-training: Train on trillions of tokens or millions of images using self-supervised objectives (no manual labels needed).',
      'Emergent Capabilities: The base model acquires grammar, world concepts, reasoning patterns, and visual structures.',
      'Adaptation: Adapt the same foundation model via prompting, RAG, or lightweight fine-tuning (e.g., LoRA) for specialized tasks.',
    ],
    where: 'Enterprise knowledge assistants, medical imaging bases, code copilots, speech recognition bases, and multimodal systems.',
    example: {
      input: 'One pre-trained base model -> adapted to 3 different tasks',
      process: 'Same weights + different prompts/adapters handle Legal QA, Python debugging, and Email summarization.',
      output: 'Three specialized applications built on one shared foundation.',
    },
    advantages: [
      'Dramatically reduces task-specific labeled data requirements.',
      'Transfers general knowledge across domains.',
    ],
    limitations: [
      'Pre-training requires huge GPU clusters and energy.',
      'Any flaw or bias in the base model propagates to downstream apps.',
    ],
    diagram: {
      title: 'One Foundation Model, Many Downstream Tasks',
      caption: 'Pre-train once on broad data, then adapt to specialized tasks',
      nodes: [
        { id: '1', label: 'Broad Unlabeled Data', sublabel: 'Web, Code, Books, Images', tone: 'slate' },
        { id: '2', label: 'Foundation Model', sublabel: 'Self-Supervised Pre-training', tone: 'purple' },
        { id: '3', label: 'Adaptation Layer', sublabel: 'Prompt / RAG / LoRA', tone: 'sky' },
        { id: '4', label: 'Downstream Apps', sublabel: 'QA, Coding, Vision, Audio', tone: 'emerald' },
      ],
    },
  },
  {
    id: 'llm',
    title: 'What is a Large Language Model (LLM)?',
    badge: 'Text Foundation',
    what: 'A Large Language Model (LLM) is a text-focused Foundation Model—typically built on the Transformer decoder architecture with billions of parameters—trained to predict and generate coherent human and programming languages.',
    why: 'Language encodes instructions, facts, logic, and code. An LLM turns natural language into a universal interface for computing.',
    how: [
      'Tokenize massive corpora of books, articles, websites, and source code into subword tokens.',
      'Train the Transformer via next-token prediction: given tokens t₁…t_k, predict t_{k+1}.',
      'Align the model with Instruction Tuning and RLHF/DPO so it follows human instructions helpfully and safely.',
    ],
    where: 'Chatbots, tutoring systems, software development assistants, document summarization, and agentic tool orchestration.',
    example: {
      input: 'Context: "The capital of France is"',
      process: 'LLM computes next-token probabilities across 50,000+ vocabulary tokens.',
      output: 'Highest probability token: "Paris" (p ≈ 0.94)',
    },
    advantages: [
      'Strong zero-shot and few-shot generalization across text tasks.',
      'Handles reasoning chains, translation, and structured formatting.',
    ],
    limitations: [
      'Fixed context window limits how much text fits in working memory.',
      'Prone to confident hallucinations on obscure or post-cutoff facts.',
    ],
    diagram: {
      title: 'How an LLM Generates Text Token by Token',
      caption: 'Autoregressive loop predicting one token at a time',
      nodes: [
        { id: '1', label: 'Prompt Tokens', sublabel: '"Photosynthesis converts"', tone: 'slate' },
        { id: '2', label: 'Transformer Layers', sublabel: 'Self-Attention + MLP', tone: 'purple' },
        { id: '3', label: 'Softmax Probabilities', sublabel: '"sunlight" (0.72), "light" (0.21)', tone: 'sky' },
        { id: '4', label: 'Append & Repeat', sublabel: 'Autoregressive Loop', tone: 'emerald' },
      ],
      cycleLabel: 'Appends chosen token to input for next step',
    },
  },
  {
    id: 'multimodal-model',
    title: 'What is a Multimodal Model?',
    badge: 'Cross-Modal',
    what: 'A Multimodal Model is an AI architecture capable of understanding, aligning, and/or generating across multiple data modalities—such as text, images, audio, and video—within one unified system.',
    why: 'The real world is not text-only. Students learn from diagrams, charts, spoken lectures, and code together; multimodal models bridge sight, sound, and language.',
    how: [
      'Modality-specific encoders convert images (into visual patches), audio (into spectrograms), and text (into tokens) into a shared embedding dimension.',
      'Cross-attention or unified Transformer layers align concepts across modalities (linking the word "dog" to pixels of a dog).',
      'Decoder heads output text answers, generated images, or synthesized speech.',
    ],
    where: 'Describing medical charts, solving photographed homework problems, generating images from text prompts, and real-time voice-vision assistants.',
    example: {
      input: 'Photo of a circuit diagram + Text: "Why won’t the LED light up?"',
      process: 'Vision encoder detects reversed diode polarity; text decoder explains the issue.',
      output: '"The LED is reverse-biased; flip the anode toward the positive resistor terminal."',
    },
    advantages: [
      'Processes rich real-world context (charts, screenshots, speech) directly.',
      'Enables cross-modal creation like text-to-image and image-to-code.',
    ],
    limitations: [
      'Complex alignment across modalities can still produce visual hallucinations.',
      'Higher memory and latency than unimodal text models.',
    ],
    diagram: {
      title: 'Shared Multimodal Representation',
      caption: 'Mapping text, vision, and audio into one shared reasoning space',
      nodes: [
        { id: '1', label: 'Text / Image / Audio', sublabel: 'Modality Encoders', tone: 'slate' },
        { id: '2', label: 'Shared Embedding Space', sublabel: 'Aligned Cross-Modal Vectors', tone: 'sky' },
        { id: '3', label: 'Unified Backbone', sublabel: 'Cross-Attention Reasoning', tone: 'purple' },
        { id: '4', label: 'Multimodal Output', sublabel: 'Text, Image, or Speech', tone: 'emerald' },
      ],
    },
  },
  {
    id: 'generative-vs-discriminative',
    title: 'How Generative AI Differs from Discriminative AI',
    badge: 'Key Distinction',
    what: 'Discriminative AI learns boundaries between classes to predict a label Y given input X (P(Y|X)). Generative AI learns how the data X itself is formed (P(X) or P(X,Y)) so it can create new examples.',
    why: 'This is one of the most tested foundational concepts in AI courses: knowing whether a task needs classification/regression (discriminative) or synthesis/creation (generative).',
    how: [
      'Discriminative approach: Focus only on features that separate Class A from Class B (e.g., pointy ears vs floppy ears).',
      'Generative approach: Learn all details required to draw a complete Class A or Class B example from scratch.',
      'Mathematically: Discriminative models P(Y|X); Generative models P(X,Y) or P(X|Y)P(Y).',
    ],
    where: 'Discriminative: spam filters, fraud alerts, tumor binary classifiers. Generative: chatbots, image generators, synthetic training data.',
    example: {
      input: 'Dataset of handwritten digits (0–9)',
      process: 'Discriminative draws boundaries separating 0–9; Generative learns stroke distributions of each digit.',
      output: 'Discriminative: "This image is a 4" | Generative: Draws a brand-new "4"',
    },
    advantages: [
      'Discriminative models are often simpler, faster, and more accurate for pure classification.',
      'Generative models can synthesize missing data, handle open-ended prompts, and explain/create.',
    ],
    limitations: [
      'Using an LLM for simple binary classification can be slower and costlier than a dedicated discriminative classifier.',
    ],
    diagram: {
      title: 'Decision Boundary vs. Data Distribution',
      caption: 'Discriminative separates classes; Generative models the full shape of data',
      nodes: [
        { id: '1', label: 'Input X', sublabel: 'Image or Text', tone: 'slate' },
        { id: '2', label: 'Discriminative P(Y|X)', sublabel: 'Finds Boundary -> Label Y', tone: 'amber' },
        { id: '3', label: 'Generative P(X|Y)', sublabel: 'Learns Structure -> New X', tone: 'emerald' },
      ],
    },
  },
  {
    id: 'learns-patterns',
    title: 'How Generative AI Learns Patterns from Training Data',
    badge: 'Training Pipeline',
    what: 'Generative AI learns by repeatedly trying to reconstruct, denoise, or predict masked/next elements in training examples and adjusting millions or billions of weights via backpropagation whenever it makes an error.',
    why: 'Models do not store a database of answers to copy-paste; instead, they compress statistical relationships—grammar, lighting, physics, syntax—into numerical weights.',
    how: [
      'Self-Supervised Task: Hide part of the data (e.g., next word in a sentence, or clean pixels behind noise).',
      'Forward Pass: The model makes a prediction using its current weights.',
      'Loss Calculation: Measure error between prediction and ground truth (e.g., Cross-Entropy or MSE).',
      'Backpropagation & Gradient Descent: Update weights slightly in the direction that lowers the loss across billions of steps.',
    ],
    where: 'Pre-training phases of GPT, Llama, Stable Diffusion, and Whisper.',
    example: {
      input: 'Training sentence: "Water boils at 100 degrees ___"',
      process: 'Model initially predicts "miles" (high loss) -> gradient descent shifts weights toward "Celsius".',
      output: 'After training on many science texts, P("Celsius") climbs sharply.',
    },
    advantages: [
      'Self-supervision removes the bottleneck of manually labeling billions of examples.',
      'Captures subtle long-range relationships automatically.',
    ],
    limitations: [
      'Memorization risk if training data contains duplicates.',
      'Absorbs biases and inaccuracies present in raw training corpora.',
    ],
    diagram: {
      title: 'Self-Supervised Training Loop',
      caption: 'Predict -> Measure Loss -> Backpropagate -> Update Weights',
      nodes: [
        { id: '1', label: 'Training Data', sublabel: 'Mask Next Token / Add Noise', tone: 'slate' },
        { id: '2', label: 'Model Prediction', sublabel: 'Forward Pass', tone: 'sky' },
        { id: '3', label: 'Loss Function', sublabel: 'Compare vs Ground Truth', tone: 'rose' },
        { id: '4', label: 'Gradient Descent', sublabel: 'Update Weights θ', tone: 'emerald' },
      ],
      cycleLabel: 'Repeats across millions of mini-batches',
    },
  },
  {
    id: 'generates-content',
    title: 'How Generative AI Generates New Content',
    badge: 'Inference Pipeline',
    what: 'At inference time (generation), a trained model freezes its weights and transforms a user prompt—plus controlled randomness—into new output step by step.',
    why: 'Understanding inference reveals why the same prompt can yield creative variations (via temperature/seed) and why generation takes sequential steps rather than instant lookup.',
    how: [
      'Encode Prompt: Convert user text/image into tokens or conditioning vectors.',
      'Initialize State: Start with prompt context (LLMs) or pure Gaussian noise (Diffusion) or latent vector z (GAN/VAE).',
      'Iterative Synthesis: Sample next token one by one (Autoregressive) or remove noise over T steps (Diffusion).',
      'Decode & Post-Process: Convert tokens back to readable text or latents back to RGB pixels / audio waveforms.',
    ],
    where: 'Every interactive chat response, AI-generated illustration, synthetic voiceover, and code completion.',
    example: {
      input: 'Prompt: "Summarize Newton’s First Law in simple words."',
      process: 'Model runs 35 forward passes, generating one token per pass until reaching an end-of-sequence token.',
      output: '"Objects keep resting or moving steadily unless an outside force pushes or pulls them."',
    },
    advantages: [
      'Flexible control via temperature, top-k/top-p, seeds, and system instructions.',
      'Produces tailored content on demand.',
    ],
    limitations: [
      'Sequential token/denoising steps cause noticeable latency.',
      'Non-deterministic sampling can produce inconsistent outputs without fixed seeds.',
    ],
    diagram: {
      title: 'Inference Generation Pipeline',
      caption: 'From user prompt to decoded synthetic artifact',
      nodes: [
        { id: '1', label: 'User Prompt', sublabel: 'Conditioning Input', tone: 'slate' },
        { id: '2', label: 'Encoder / Tokenizer', sublabel: 'Numeric Vectors', tone: 'sky' },
        { id: '3', label: 'Iterative Sampler', sublabel: 'Next Token or Denoise', tone: 'purple' },
        { id: '4', label: 'Detokenizer / Decoder', sublabel: 'Final Human Output', tone: 'emerald' },
      ],
    },
  },
  {
    id: 'apps-ethics',
    title: 'Applications, Advantages, Limitations, and Ethical Considerations',
    badge: 'Impact & Ethics',
    what: 'An objective academic evaluation of where Generative AI creates real value, where it fails technically, and what ethical guardrails society and engineers must enforce.',
    why: 'Responsible engineering requires knowing not just how to build models, but when NOT to trust them blindly and how to prevent harm.',
    how: [
      'Map High-Value Applications: Education tutoring, software productivity, accessibility (captions/TTS), scientific discovery.',
      'Identify Technical Limits: Hallucinations, outdated knowledge, weak math without tools, high compute/energy cost.',
      'Apply Ethical Controls: Consent & data privacy, bias auditing, watermarking/provenance, human-in-the-loop review for high-stakes decisions.',
    ],
    where: 'Crucial in healthcare, law, education, journalism, hiring, and public-sector deployments.',
    example: {
      input: 'Using GenAI to draft a medical discharge summary',
      process: 'AI drafts clear patient instructions from doctor notes -> physician verifies every dosage before signing.',
      output: 'Faster communication with strict human accountability.',
    },
    advantages: [
      'Expands accessibility (translation, reading assistance, personalized study aids).',
      'Automates boilerplate drafting so humans focus on judgment and creativity.',
    ],
    limitations: [
      'Deepfakes, misinformation, copyright disputes, bias amplification, and environmental footprint.',
    ],
    diagram: {
      title: 'Balanced GenAI Governance Loop',
      caption: 'Pairing capability with verification and ethical safeguards',
      nodes: [
        { id: '1', label: 'GenAI Capability', sublabel: 'Speed & Synthesis', tone: 'sky' },
        { id: '2', label: 'Risk Check', sublabel: 'Bias, Privacy, Hallucination', tone: 'rose' },
        { id: '3', label: 'Guardrails & Human Review', sublabel: 'Verification & Provenance', tone: 'emerald' },
      ],
    },
  },
];
