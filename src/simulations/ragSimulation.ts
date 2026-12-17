import { cosineSimilarity } from './mathEngine';

export interface RagDocumentChunk {
  id: string;
  title: string;
  source: string;
  text: string;
  // 6D topic vector: [hallucinations, retrieval/rag, lora/finetune, attention, privacy, diffusion]
  embedding: number[];
}

export interface RagQueryPreset {
  id: string;
  query: string;
  embedding: number[];
  noRagAnswer: string;
  ragAnswerPrefix: string;
}

export const RAG_DOCUMENTS: RagDocumentChunk[] = [
  {
    id: 'doc-1',
    title: 'Grounding LLMs with RAG (Section 4.2)',
    source: 'Academic Handbook p.42',
    text: 'Retrieval-Augmented Generation reduces hallucinations by fetching verified external document chunks at query time and placing them inside the LLM prompt context.',
    embedding: [0.92, 0.95, 0.12, 0.1, 0.25, 0.05],
  },
  {
    id: 'doc-2',
    title: 'Vector Databases & Cosine Similarity',
    source: 'IR Lecture Notes p.18',
    text: 'Vector search embeds queries and chunks into dense vectors, then ranks matches using cosine similarity cos(θ) = (A·B)/(||A|| ||B||) to find semantic meaning.',
    embedding: [0.35, 0.96, 0.15, 0.2, 0.1, 0.05],
  },
  {
    id: 'doc-3',
    title: 'LoRA & Parameter-Efficient Fine-Tuning',
    source: 'Model Adaptation Guide p.7',
    text: 'LoRA freezes pre-trained model weights and injects trainable low-rank matrices A and B, cutting fine-tuning memory by over 80% while adapting style or format.',
    embedding: [0.15, 0.18, 0.97, 0.25, 0.1, 0.1],
  },
  {
    id: 'doc-4',
    title: 'Enterprise Data Privacy & Local LLMs',
    source: 'SP Security Brief p.11',
    text: 'Private RAG pipelines keep sensitive hospital or banking records inside an internal vector store so proprietary data never needs to be baked into model weights.',
    embedding: [0.45, 0.72, 0.2, 0.08, 0.96, 0.04],
  },
  {
    id: 'doc-5',
    title: 'Transformer Self-Attention Mechanism',
    source: 'Deep Learning Ch.9',
    text: 'Scaled dot-product attention computes relevance scores between Query and Key vectors to dynamically weigh context across the sequence.',
    embedding: [0.12, 0.15, 0.22, 0.98, 0.05, 0.12],
  },
];

export const RAG_QUERIES: RagQueryPreset[] = [
  {
    id: 'rag-hallucination',
    query: 'How does RAG reduce AI hallucinations?',
    embedding: [0.9, 0.94, 0.1, 0.12, 0.2, 0.05],
    noRagAnswer:
      'Without retrieval, a standalone LLM relies solely on frozen training memory and may invent plausible-sounding citations or outdated facts.',
    ragAnswerPrefix:
      'Based on the retrieved academic sources, RAG lowers hallucinations by injecting verified passages directly into the context window before generation.',
  },
  {
    id: 'rag-privacy',
    query: 'Why use RAG instead of fine-tuning for private hospital records?',
    embedding: [0.35, 0.78, 0.55, 0.08, 0.94, 0.04],
    noRagAnswer:
      'A standalone model cannot see private hospital records unless trained on them, which risks memorizing sensitive patient data into weights.',
    ragAnswerPrefix:
      'Retrieved policy notes confirm that private RAG enforces access control at retrieval time and keeps confidential records out of model weights.',
  },
  {
    id: 'rag-lora',
    query: 'How does LoRA reduce fine-tuning GPU memory?',
    embedding: [0.12, 0.2, 0.96, 0.25, 0.1, 0.08],
    noRagAnswer:
      'Without retrieved documentation, the model gives a generic summary without referencing your specific course guide.',
    ragAnswerPrefix:
      'According to the retrieved adaptation guide, LoRA freezes original weights and trains only compact low-rank matrices A and B.',
  },
];

export const RAG_STEPS = [
  {
    step: 0,
    title: 'Step 1: User Submits Natural Language Query',
    explanation:
      'A student or system asks a question that requires accurate, up-to-date, or private domain facts.',
  },
  {
    step: 1,
    title: 'Step 2: Query Embedding Generation',
    explanation:
      'An embedding model converts the user query into a dense numerical vector capturing its semantic meaning.',
  },
  {
    step: 2,
    title: 'Step 3: Vector Database Cosine Similarity Search',
    explanation:
      'The query vector is compared against pre-indexed document chunk vectors in the local vector store using Cosine Similarity.',
  },
  {
    step: 3,
    title: 'Step 4: Top-K Relevant Chunks Retrieved',
    explanation:
      'The highest-scoring K document chunks are selected and appended to the system prompt as grounded evidence.',
  },
  {
    step: 4,
    title: 'Step 5: Grounded LLM Response Generation',
    explanation:
      'The generator synthesizes an answer anchored to the retrieved chunks with source citations, sharply reducing hallucinations.',
  },
];

export function runRagRetrieval(queryId: string, topK: number) {
  const query = RAG_QUERIES.find((q) => q.id === queryId) ?? RAG_QUERIES[0];
  const scored = RAG_DOCUMENTS.map((doc) => ({
    doc,
    score: Number(cosineSimilarity(query.embedding, doc.embedding).toFixed(3)),
  })).sort((a, b) => b.score - a.score);

  const retrieved = scored.slice(0, Math.max(1, Math.min(topK, scored.length)));
  return {
    query,
    scored,
    retrieved,
  };
}
