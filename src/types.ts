export type SectionId =
  | 'overview'
  | 'fundamentals'
  | 'types'
  | 'architectures'
  | 'methods'
  | 'tools'
  | 'special-topics'
  | 'visual-lab'
  | 'math'
  | 'comparisons';

export type VisualizerId =
  | 'gan'
  | 'vae'
  | 'transformer'
  | 'diffusion'
  | 'rag'
  | 'prompt';

export interface DiagramNode {
  id: string;
  label: string;
  sublabel?: string;
  tone?: 'sky' | 'purple' | 'emerald' | 'amber' | 'rose' | 'slate';
}

export interface DiagramFlow {
  title: string;
  caption: string;
  nodes: DiagramNode[];
  cycleLabel?: string;
}

export interface ConceptTopic {
  id: string;
  title: string;
  badge?: string;
  what: string;
  why: string;
  how: string[];
  where: string;
  example: {
    input: string;
    process: string;
    output: string;
  };
  advantages: string[];
  limitations: string[];
  diagram?: DiagramFlow;
}

export interface GenAITypeItem {
  id: string;
  category:
    | 'Text Generation'
    | 'Image Generation'
    | 'Audio Generation'
    | 'Video Generation'
    | 'Code Generation'
    | 'Multimodal Generation';
  title: string;
  what: string;
  why: string;
  how: string[];
  where: string;
  inputOutputExample: {
    input: string;
    output: string;
  };
  applications: string[];
  advantages: string[];
  limitations: string[];
  toolsAndModels: string[];
  diagram: DiagramFlow;
}

export interface ArchitectureTopic {
  id: string;
  family:
    | 'GANs'
    | 'VAEs'
    | 'Transformers'
    | 'Diffusion Models'
    | 'Autoregressive Models'
    | 'Other Generative Architectures';
  title: string;
  definition: string;
  what: string;
  why: string;
  how: string[];
  where: string;
  formulaLatex: string;
  formulaExplanation: string;
  numericalExample: string;
  applications: string[];
  advantages: string[];
  limitations: string[];
  comparisonNote: string;
  variants?: { name: string; summary: string }[];
  diagram: DiagramFlow;
  linkedVisualizer?: VisualizerId;
}

export interface MethodTopic {
  id: string;
  group:
    | 'Prompting & In-Context'
    | 'Knowledge & Retrieval'
    | 'Adaptation & Alignment'
    | 'Decoding & Optimization'
    | 'Agents & Context';
  title: string;
  what: string;
  why: string;
  how: string[];
  where: string;
  practicalExample: {
    scenario: string;
    input: string;
    output: string;
  };
  advantages: string[];
  limitations: string[];
  comparison: string;
  formulaLatex?: string;
  diagram: DiagramFlow;
}

export type ToolKind = 'Model' | 'Application' | 'Framework' | 'Platform';

export interface ToolItem {
  id: string;
  name: string;
  category:
    | 'Text & LLM Platforms'
    | 'Image Generation'
    | 'Video Generation'
    | 'Audio Generation'
    | 'Development & Model Platforms';
  kind: ToolKind;
  purpose: string;
  whatItDoes: string;
  typicalInput: string;
  typicalOutput: string;
  applications: string[];
  distinctionNote: string;
}

export interface SpecialTopic {
  id: string;
  cluster: 'Domain Applications' | 'Systems & Agents' | 'Governance, Safety & Trust';
  title: string;
  definition: string;
  purpose: string;
  workingPrinciple: string[];
  what: string;
  why: string;
  how: string;
  where: string;
  practicalUseCase: string;
  benefits: string[];
  challenges: string[];
  realWorldExample: string;
  diagram: DiagramFlow;
}

export interface MathTopic {
  id: string;
  title: string;
  simpleExplanation: string;
  formulaLatex: string;
  variables: { symbol: string; meaning: string }[];
  numericalExample: {
    setup: string;
    steps: string[];
    result: string;
  };
  whereUsed: string;
}

export interface ComparisonTableData {
  id: string;
  title: string;
  subtitle: string;
  columns: string[];
  rows: string[][];
  keyTakeaway: string;
}

export interface RevisionItem {
  id: string;
  term: string;
  definition: string;
  keyPoint: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}
