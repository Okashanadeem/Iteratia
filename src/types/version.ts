export interface Version {
  _id?: string;
  id: string; // nanoid
  projectId: string;
  content: string;
  source: 'manual' | 'ai-merge' | 'restore';
  message?: string;
  metadata: {
    wordCount: number;
    charCount: number;
    modificationsApplied?: number;
  };
  createdAt: Date;
}
