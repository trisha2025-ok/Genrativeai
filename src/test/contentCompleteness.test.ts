import { describe, expect, it } from 'vitest';
import { FUNDAMENTALS_TOPICS } from '../concepts/fundamentalsData';
import { GENAI_TYPES_DATA } from '../concepts/typesData';
import { ARCHITECTURES_DATA } from '../architectures/architecturesData';
import { METHODS_DATA } from '../methods/methodsData';
import { TOOLS_DATA } from '../datasets/toolsData';
import { SPECIAL_TOPICS_DATA } from '../special-topics/specialTopicsData';
import { MATH_TOPICS } from '../concepts/mathData';
import { COMPARISON_TABLES } from '../datasets/comparisonData';

describe('Academic Curriculum Coverage', () => {
  it('includes all core Fundamentals topics with What/Why/How/Where', () => {
    expect(FUNDAMENTALS_TOPICS.length).toBeGreaterThanOrEqual(11);
    for (const topic of FUNDAMENTALS_TOPICS) {
      expect(topic.what.length).toBeGreaterThan(10);
      expect(topic.why.length).toBeGreaterThan(10);
      expect(topic.how.length).toBeGreaterThan(0);
      expect(topic.where.length).toBeGreaterThan(10);
    }
  });

  it('covers all 6 Generative AI type categories', () => {
    const categories = new Set(GENAI_TYPES_DATA.map((t) => t.category));
    expect(categories).toEqual(
      new Set([
        'Text Generation',
        'Image Generation',
        'Audio Generation',
        'Video Generation',
        'Code Generation',
        'Multimodal Generation',
      ])
    );
  });

  it('covers all 6 major architecture families with formulas and numerical examples', () => {
    expect(ARCHITECTURES_DATA).toHaveLength(6);
    for (const arch of ARCHITECTURES_DATA) {
      expect(arch.formulaLatex.length).toBeGreaterThan(5);
      expect(arch.numericalExample.length).toBeGreaterThan(10);
    }
  });

  it('includes all 24 Generative AI methods and techniques', () => {
    expect(METHODS_DATA).toHaveLength(24);
  });

  it('clearly categorizes tools as Model, Application, Framework, or Platform', () => {
    const kinds = new Set(TOOLS_DATA.map((t) => t.kind));
    expect(kinds).toEqual(new Set(['Model', 'Application', 'Framework', 'Platform']));
    expect(TOOLS_DATA.length).toBeGreaterThanOrEqual(24);
  });

  it('includes all 20 Special Purpose (SP) topics', () => {
    expect(SPECIAL_TOPICS_DATA).toHaveLength(20);
  });

  it('includes all 13 mathematical explanations and 9 comparison tables', () => {
    expect(MATH_TOPICS).toHaveLength(13);
    expect(COMPARISON_TABLES).toHaveLength(9);
  });
});
