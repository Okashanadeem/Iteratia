import { create } from 'zustand';
import { Modification } from '@/types/modification';

export interface Analysis {
  coreMessage: string;
  audience: string;
  identifiedWeaknesses: string[];
}

interface ModificationState {
  generatedModifications: Modification[];
  approvedModifications: Modification[];
  currentAnalysis: Analysis | null;
  isGenerating: boolean;
  
  setGenerated: (mods: Modification[], analysis?: Analysis) => void;
  approve: (id: string) => void;
  reject: (id: string) => void;
  setGenerating: (loading: boolean) => void;
  clearAll: () => void;
}

export const useModificationStore = create<ModificationState>((set) => ({
  generatedModifications: [],
  approvedModifications: [],
  currentAnalysis: null,
  isGenerating: false,

  setGenerated: (mods, analysis) => set({ 
    generatedModifications: mods,
    currentAnalysis: analysis || null
  }),
  
  approve: (id) => set((state) => {
    const mod = state.generatedModifications.find((m) => m.id === id);
    if (!mod) return state;
    
    return {
      generatedModifications: state.generatedModifications.filter((m) => m.id !== id),
      approvedModifications: [...state.approvedModifications, mod],
    };
  }),

  reject: (id) => set((state) => ({
    generatedModifications: state.generatedModifications.filter((m) => m.id !== id),
  })),

  setGenerating: (loading) => set({ isGenerating: loading }),

  clearAll: () => set({ 
    generatedModifications: [], 
    approvedModifications: [], 
    currentAnalysis: null 
  }),
}));