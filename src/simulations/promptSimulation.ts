export interface PromptComponentsState {
  role: boolean;
  context: boolean;
  constraints: boolean;
  fewShot: boolean;
  format: boolean;
}

export const PROMPT_STEPS = [
  {
    step: 0,
    title: 'Step 1: Base User Request',
    explanation:
      'Every prompt begins with a core task (e.g., "Explain overfitting"). Without structure, the model must guess the audience, depth, and format.',
  },
  {
    step: 1,
    title: 'Step 2: Assemble Prompt Components',
    explanation:
      'Toggle Role, Context, Constraints, Few-Shot Examples, and Output Format to see how clear instructions steer attention.',
  },
  {
    step: 2,
    title: 'Step 3: Token Conditioning & Attention Steering',
    explanation:
      'During prefill, the Transformer attends across your prompt tokens. Specific constraints and examples activate relevant latent concepts and suppress vague filler.',
  },
  {
    step: 3,
    title: 'Step 4: Generated Response Preview',
    explanation:
      'Compare how the model responds to a minimal prompt versus your engineered prompt.',
  },
  {
    step: 4,
    title: 'Step 5: Weak vs. Engineered Comparison',
    explanation:
      'Inspect clarity score, structure, and educational value side by side.',
  },
];

export function simulatePromptEngineering(components: PromptComponentsState) {
  const parts: { label: string; text: string }[] = [];
  let score = 25;

  if (components.role) {
    parts.push({
      label: 'Role',
      text: 'You are a patient Computer Science professor teaching first-year students.',
    });
    score += 15;
  }
  if (components.context) {
    parts.push({
      label: 'Context',
      text: 'The student is learning Machine Learning for the first time and knows basic algebra.',
    });
    score += 15;
  }
  parts.push({
    label: 'Task',
    text: 'Explain what overfitting is and how to prevent it.',
  });
  if (components.constraints) {
    parts.push({
      label: 'Constraints',
      text: 'Keep sentences under 20 words, avoid unexplained jargon, and stay under 120 words.',
    });
    score += 15;
  }
  if (components.fewShot) {
    parts.push({
      label: 'Few-Shot Example',
      text: 'Example style — "Underfitting: Like memorizing zero chapters before an exam -> fails both practice & final tests."',
    });
    score += 15;
  }
  if (components.format) {
    parts.push({
      label: 'Output Format',
      text: 'Respond with: (1) One-sentence definition, (2) Everyday analogy, (3) Two prevention steps.',
    });
    score += 15;
  }

  const weakOutput =
    'Overfitting is a modeling error in machine learning where a function is too closely aligned to a limited set of data points, resulting in high variance and poor generalization on unseen test distributions.';

  const strongLines: string[] = [];
  if (components.format) {
    strongLines.push(
      '1. Definition: Overfitting happens when a model memorizes training examples instead of learning the real pattern.'
    );
  } else {
    strongLines.push(
      'Overfitting happens when a model memorizes its training data so closely that it struggles on new inputs.'
    );
  }

  if (components.fewShot) {
    strongLines.push(
      '2. Analogy: Like memorizing exact practice-quiz answers -> scores 100% on practice, fails new exam questions.'
    );
  } else if (components.role || components.context) {
    strongLines.push(
      '2. Analogy: Imagine memorizing only yesterday’s quiz questions word-for-word instead of understanding the topic.'
    );
  }

  if (components.constraints || components.format) {
    strongLines.push(
      '3. Prevention: (a) Test on unseen validation data, and (b) Use more diverse training examples or regularization.'
    );
  }

  return {
    assembledParts: parts,
    clarityScore: score,
    weakPrompt: 'Explain overfitting.',
    weakOutput,
    engineeredOutput: strongLines.join('\n'),
  };
}
