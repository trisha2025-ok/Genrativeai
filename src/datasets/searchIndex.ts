import { SectionId } from '../types';
import { FUNDAMENTALS_TOPICS } from '../concepts/fundamentalsData';
import { GENAI_TYPES_DATA } from '../concepts/typesData';
import { ARCHITECTURES_DATA } from '../architectures/architecturesData';
import { METHODS_DATA } from '../methods/methodsData';
import { TOOLS_DATA } from '../datasets/toolsData';
import { SPECIAL_TOPICS_DATA } from '../special-topics/specialTopicsData';
import { MATH_TOPICS } from '../concepts/mathData';

export interface SearchHit {
  id: string;
  title: string;
  section: SectionId;
  sectionLabel: string;
  snippet: string;
}

const ALL_ENTRIES: SearchHit[] = [
  ...FUNDAMENTALS_TOPICS.map((t) => ({
    id: t.id,
    title: t.title,
    section: 'fundamentals' as SectionId,
    sectionLabel: 'Fundamentals',
    snippet: t.what,
  })),
  ...GENAI_TYPES_DATA.map((t) => ({
    id: t.id,
    title: t.title,
    section: 'types' as SectionId,
    sectionLabel: 'GenAI Types',
    snippet: t.what,
  })),
  ...ARCHITECTURES_DATA.map((a) => ({
    id: a.id,
    title: a.title,
    section: 'architectures' as SectionId,
    sectionLabel: 'Architectures',
    snippet: a.definition,
  })),
  ...METHODS_DATA.map((m) => ({
    id: m.id,
    title: m.title,
    section: 'methods' as SectionId,
    sectionLabel: 'Methods',
    snippet: m.what,
  })),
  ...TOOLS_DATA.map((t) => ({
    id: t.id,
    title: t.name,
    section: 'tools' as SectionId,
    sectionLabel: 'Tools & Platforms',
    snippet: t.purpose,
  })),
  ...SPECIAL_TOPICS_DATA.map((sp) => ({
    id: sp.id,
    title: sp.title,
    section: 'special-topics' as SectionId,
    sectionLabel: 'Special Purpose (SP)',
    snippet: sp.definition,
  })),
  ...MATH_TOPICS.map((m) => ({
    id: m.id,
    title: m.title,
    section: 'math' as SectionId,
    sectionLabel: 'Math & Formulas',
    snippet: m.simpleExplanation,
  })),
];

export const TOTAL_CURRICULUM_TOPICS = ALL_ENTRIES.length;

export function searchAllTopics(query: string, limit = 8): SearchHit[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return ALL_ENTRIES.filter(
    (entry) =>
      entry.title.toLowerCase().includes(q) ||
      entry.snippet.toLowerCase().includes(q) ||
      entry.sectionLabel.toLowerCase().includes(q)
  ).slice(0, limit);
}
