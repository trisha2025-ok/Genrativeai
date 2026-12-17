import { create } from 'zustand';
import { SectionId, VisualizerId } from '../types';

export interface SimControlState {
  step: number;
  maxSteps: number;
  isPlaying: boolean;
  speed: number; // 0.5, 1, 1.5, 2
}

interface PlaygroundState {
  activeSection: SectionId;
  activeVisualizer: VisualizerId;
  theme: 'light' | 'dark';
  projectorMode: boolean;
  searchQuery: string;
  studiedIds: string[];
  simulations: Record<VisualizerId, SimControlState>;

  // Interactive parameters for specific labs
  ganEpochPreset: number;
  vaeLatentZ1: number;
  vaeLatentZ2: number;
  transformerSentenceId: string;
  transformerSelectedTokenIdx: number;
  diffusionTargetId: 'mountain' | 'digit' | 'waveform';
  ragQueryId: string;
  ragTopK: number;
  promptComponents: {
    role: boolean;
    context: boolean;
    constraints: boolean;
    fewShot: boolean;
    format: boolean;
  };

  setActiveSection: (section: SectionId) => void;
  setActiveVisualizer: (viz: VisualizerId) => void;
  toggleTheme: () => void;
  toggleProjectorMode: () => void;
  setSearchQuery: (q: string) => void;
  toggleStudied: (id: string) => void;

  // Simulation controls
  playSim: (viz: VisualizerId) => void;
  pauseSim: (viz: VisualizerId) => void;
  togglePlaySim: (viz: VisualizerId) => void;
  stepForwardSim: (viz: VisualizerId) => void;
  stepBackwardSim: (viz: VisualizerId) => void;
  resetSim: (viz: VisualizerId) => void;
  setSimStep: (viz: VisualizerId, step: number) => void;
  setSimSpeed: (viz: VisualizerId, speed: number) => void;

  // Parameter setters
  setVaeLatent: (z1: number, z2: number) => void;
  setTransformerSentence: (id: string) => void;
  setTransformerTokenIdx: (idx: number) => void;
  setDiffusionTarget: (target: 'mountain' | 'digit' | 'waveform') => void;
  setRagQuery: (id: string) => void;
  setRagTopK: (k: number) => void;
  togglePromptComponent: (key: keyof PlaygroundState['promptComponents']) => void;
  setAllPromptComponents: (enabled: boolean) => void;
}

const initialSimulations: Record<VisualizerId, SimControlState> = {
  gan: { step: 0, maxSteps: 5, isPlaying: false, speed: 1 },
  vae: { step: 0, maxSteps: 4, isPlaying: false, speed: 1 },
  transformer: { step: 0, maxSteps: 5, isPlaying: false, speed: 1 },
  diffusion: { step: 0, maxSteps: 6, isPlaying: false, speed: 1 },
  rag: { step: 0, maxSteps: 4, isPlaying: false, speed: 1 },
  prompt: { step: 0, maxSteps: 4, isPlaying: false, speed: 1 },
};

export const usePlaygroundStore = create<PlaygroundState>((set) => ({
  activeSection: 'overview',
  activeVisualizer: 'gan',
  theme: 'light',
  projectorMode: false,
  searchQuery: '',
  studiedIds: [],
  simulations: initialSimulations,

  ganEpochPreset: 0,
  vaeLatentZ1: 0.35,
  vaeLatentZ2: -0.25,
  transformerSentenceId: 'cat-mat',
  transformerSelectedTokenIdx: 4,
  diffusionTargetId: 'mountain',
  ragQueryId: 'rag-hallucination',
  ragTopK: 2,
  promptComponents: {
    role: true,
    context: true,
    constraints: false,
    fewShot: false,
    format: true,
  },

  setActiveSection: (activeSection) => set({ activeSection }),
  setActiveVisualizer: (activeVisualizer) => set({ activeVisualizer }),
  toggleTheme: () =>
    set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
  toggleProjectorMode: () =>
    set((state) => ({ projectorMode: !state.projectorMode })),
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  toggleStudied: (id) =>
    set((state) => ({
      studiedIds: state.studiedIds.includes(id)
        ? state.studiedIds.filter((item) => item !== id)
        : [...state.studiedIds, id],
    })),

  playSim: (viz) =>
    set((state) => ({
      simulations: {
        ...state.simulations,
        [viz]: { ...state.simulations[viz], isPlaying: true },
      },
    })),
  pauseSim: (viz) =>
    set((state) => ({
      simulations: {
        ...state.simulations,
        [viz]: { ...state.simulations[viz], isPlaying: false },
      },
    })),
  togglePlaySim: (viz) =>
    set((state) => {
      const current = state.simulations[viz];
      const nextStep =
        !current.isPlaying && current.step >= current.maxSteps ? 0 : current.step;
      return {
        simulations: {
          ...state.simulations,
          [viz]: { ...current, isPlaying: !current.isPlaying, step: nextStep },
        },
      };
    }),
  stepForwardSim: (viz) =>
    set((state) => {
      const current = state.simulations[viz];
      const nextStep = Math.min(current.maxSteps, current.step + 1);
      return {
        simulations: {
          ...state.simulations,
          [viz]: {
            ...current,
            step: nextStep,
            isPlaying: nextStep >= current.maxSteps ? false : current.isPlaying,
          },
        },
      };
    }),
  stepBackwardSim: (viz) =>
    set((state) => {
      const current = state.simulations[viz];
      return {
        simulations: {
          ...state.simulations,
          [viz]: {
            ...current,
            step: Math.max(0, current.step - 1),
            isPlaying: false,
          },
        },
      };
    }),
  resetSim: (viz) =>
    set((state) => ({
      simulations: {
        ...state.simulations,
        [viz]: { ...state.simulations[viz], step: 0, isPlaying: false },
      },
    })),
  setSimStep: (viz, step) =>
    set((state) => {
      const current = state.simulations[viz];
      const clamped = Math.max(0, Math.min(current.maxSteps, step));
      return {
        simulations: {
          ...state.simulations,
          [viz]: { ...current, step: clamped },
        },
      };
    }),
  setSimSpeed: (viz, speed) =>
    set((state) => ({
      simulations: {
        ...state.simulations,
        [viz]: { ...state.simulations[viz], speed },
      },
    })),

  setVaeLatent: (vaeLatentZ1, vaeLatentZ2) => set({ vaeLatentZ1, vaeLatentZ2 }),
  setTransformerSentence: (transformerSentenceId) =>
    set({ transformerSentenceId, transformerSelectedTokenIdx: 0 }),
  setTransformerTokenIdx: (transformerSelectedTokenIdx) =>
    set({ transformerSelectedTokenIdx }),
  setDiffusionTarget: (diffusionTargetId) => set({ diffusionTargetId }),
  setRagQuery: (ragQueryId) => set({ ragQueryId }),
  setRagTopK: (ragTopK) => set({ ragTopK }),
  togglePromptComponent: (key) =>
    set((state) => ({
      promptComponents: {
        ...state.promptComponents,
        [key]: !state.promptComponents[key],
      },
    })),
  setAllPromptComponents: (enabled) =>
    set({
      promptComponents: {
        role: enabled,
        context: enabled,
        constraints: enabled,
        fewShot: enabled,
        format: enabled,
      },
    }),
}));
