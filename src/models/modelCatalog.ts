export interface ModelSummaryEntry {
  name: string;
  family: string;
  paradigm: 'Generative' | 'Discriminative' | 'Hybrid';
  primaryModality: string;
  keyMechanism: string;
}

export const REPRESENTATIVE_MODELS: ModelSummaryEntry[] = [
  {
    name: 'GPT Family',
    family: 'Transformer (Decoder-Only)',
    paradigm: 'Generative',
    primaryModality: 'Text & Multimodal',
    keyMechanism: 'Causal self-attention + autoregressive next-token prediction',
  },
  {
    name: 'BERT',
    family: 'Transformer (Encoder-Only)',
    paradigm: 'Discriminative',
    primaryModality: 'Text & Embeddings',
    keyMechanism: 'Bidirectional masked language modeling for understanding & search',
  },
  {
    name: 'T5',
    family: 'Transformer (Encoder-Decoder)',
    paradigm: 'Generative',
    primaryModality: 'Text-to-Text',
    keyMechanism: 'Bidirectional input encoding paired with autoregressive output decoding',
  },
  {
    name: 'StyleGAN / DCGAN / CycleGAN',
    family: 'GANs',
    paradigm: 'Generative',
    primaryModality: 'Image',
    keyMechanism: 'Adversarial minimax training between Generator and Discriminator',
  },
  {
    name: 'Beta-VAE / SD VAE',
    family: 'VAEs',
    paradigm: 'Generative',
    primaryModality: 'Image & Latent Compression',
    keyMechanism: 'Probabilistic encoder-decoder with KL-regularized latent space',
  },
  {
    name: 'Stable Diffusion / FLUX / Sora',
    family: 'Latent Diffusion / DiT',
    paradigm: 'Generative',
    primaryModality: 'Image & Video',
    keyMechanism: 'Iterative reverse denoising inside compressed latent space',
  },
  {
    name: 'Mamba / Jamba',
    family: 'State Space / Hybrid',
    paradigm: 'Generative',
    primaryModality: 'Long-Context Sequences',
    keyMechanism: 'Selective state recurrence achieving linear O(n) sequence scaling',
  },
];
