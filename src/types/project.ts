export interface Project {
  _id?: string;
  id: string; // nanoid
  title: string;
  description?: string;
  currentContent: string;
  currentVersionId?: string;
  settings: {
    autoSave: boolean;
    saveInterval: number;
    defaultAIAction?: string | null;
  };
  metadata: {
    wordCount: number;
    lastAIAction?: string;
    totalVersions: number;
  };
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
}
