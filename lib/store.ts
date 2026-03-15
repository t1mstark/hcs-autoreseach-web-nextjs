import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { get, set, del } from 'idb-keyval';

// Custom storage using IndexedDB for large data
const idbStorage = {
  getItem: async (name: string): Promise<string | null> => {
    return (await get(name)) || null;
  },
  setItem: async (name: string, value: string): Promise<void> => {
    await set(name, value);
  },
  removeItem: async (name: string): Promise<void> => {
    await del(name);
  },
};

export type Language = 'en' | 'de' | 'fr';

export interface Checkpoint {
  id: string;
  timestamp: number;
  step: number;
  loss: number;
  valLoss: number;
  notes: string;
}

export interface Task {
  id: string;
  name: string;
  status: 'pending' | 'running' | 'done' | 'warning' | 'failed';
}

interface AppState {
  language: Language;
  setLanguage: (lang: Language) => void;
  
  webGpuSupported: boolean | null;
  setWebGpuSupported: (supported: boolean) => void;
  
  idea: string;
  setIdea: (idea: string) => void;
  
  dataset: string;
  setDataset: (dataset: string) => void;
  
  checkpoints: Checkpoint[];
  addCheckpoint: (cp: Checkpoint) => void;
  
  tasks: Task[];
  setTasks: (tasks: Task[]) => void;
  updateTaskStatus: (id: string, status: Task['status']) => void;
  
  trainingStatus: 'idle' | 'running' | 'paused' | 'completed';
  setTrainingStatus: (status: 'idle' | 'running' | 'paused' | 'completed') => void;
  
  metrics: { step: number; loss: number; valLoss: number }[];
  addMetric: (metric: { step: number; loss: number; valLoss: number }) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      language: 'en',
      setLanguage: (lang) => set({ language: lang }),
      
      webGpuSupported: null,
      setWebGpuSupported: (supported) => set({ webGpuSupported: supported }),
      
      idea: '',
      setIdea: (idea) => set({ idea }),
      
      dataset: '',
      setDataset: (dataset) => set({ dataset }),
      
      checkpoints: [],
      addCheckpoint: (cp) => set((state) => ({ checkpoints: [...state.checkpoints, cp] })),
      
      tasks: [
        { id: 'idea', name: 'Idea Intake', status: 'pending' },
        { id: 'dataset', name: 'Dataset Generation', status: 'pending' },
        { id: 'tokenizer', name: 'Tokenizer Prep', status: 'pending' },
        { id: 'model', name: 'Model Loading', status: 'pending' },
        { id: 'train', name: 'Training/Experiment', status: 'pending' },
      ],
      setTasks: (tasks) => set({ tasks }),
      updateTaskStatus: (id, status) => set((state) => ({
        tasks: state.tasks.map((t) => (t.id === id ? { ...t, status } : t)),
      })),
      
      trainingStatus: 'idle',
      setTrainingStatus: (status) => set({ trainingStatus: status }),
      
      metrics: [],
      addMetric: (metric) => set((state) => ({ metrics: [...state.metrics, metric] })),
    }),
    {
      name: 'hcs-autotrainer-storage',
      storage: createJSONStorage(() => idbStorage),
    }
  )
);
