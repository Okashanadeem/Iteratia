'use client';

import { useState, useEffect, useCallback, use } from 'react';
import useSWR from 'swr';
import dynamic from 'next/dynamic';
import { Project } from '@/types/project';
import { StatisticsBar } from '@/components/editor/StatisticsBar';
import { SaveStatus, SaveState } from '@/components/shared/SaveStatus';
import { useDebounce } from '@/hooks/use-debounce';
import { toast } from 'sonner';
import { Skeleton } from '@/components/ui/skeleton';
import { ActionSelector } from '@/components/ai/ActionSelector';
import { ModificationCard } from '@/components/ai/ModificationCard';
import { BucketList } from '@/components/ai/BucketList';
import { useModificationStore } from '@/lib/store/use-modification-store';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Loader2, Sparkles } from 'lucide-react';
import { VersionHistory } from '@/components/versions/VersionHistory';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

const MonacoEditor = dynamic(() => import('@/components/editor/MonacoEditor').then(mod => mod.MonacoEditor), {
  ssr: false,
  loading: () => <Skeleton className="h-full w-full" />,
});

export default function ProjectEditorPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { data, error, isLoading, mutate } = useSWR<{ project: Project }>(`/api/projects/${id}`, fetcher);
  
  const [content, setContent] = useState<string>('');
  const [saveState, setSaveState] = useState<SaveState>('idle');
  const [hasChanges, setHasChanges] = useState(false);

  const { generatedModifications, isGenerating } = useModificationStore();

  const debouncedContent = useDebounce(content, 3000);

  // Initialize content when data loads
  useEffect(() => {
    if (data?.project && content === '' && !hasChanges) {
      setContent(data.project.currentContent);
    }
  }, [data, content, hasChanges]);

  // Auto-save logic
  const saveContent = useCallback(async (newContent: string) => {
    if (!data?.project || !hasChanges) return;

    setSaveState('saving');
    try {
      const res = await fetch(`/api/projects/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: newContent }),
      });

      if (!res.ok) throw new Error('Failed to save');

      setSaveState('saved');
      setHasChanges(false);
      mutate();
      
      setTimeout(() => {
        setSaveState((prev) => (prev === 'saved' ? 'idle' : prev));
      }, 3000);
    } catch (err) {
      setSaveState('error');
      console.error(err);
      toast.error('Failed to auto-save document');
    }
  }, [data?.project, id, mutate, hasChanges]);

  useEffect(() => {
    if (debouncedContent !== data?.project?.currentContent && hasChanges) {
      saveContent(debouncedContent);
    }
  }, [debouncedContent, data?.project?.currentContent, saveContent, hasChanges]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        saveContent(content);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [content, saveContent]);

  const handleContentChange = (value: string | undefined) => {
    setContent(value || '');
    setHasChanges(true);
    if (saveState === 'saved') setSaveState('idle');
  };

  const handleRestore = (newContent: string) => {
    setContent(newContent);
    setHasChanges(false);
    mutate();
  };

  if (error) return <div className="text-destructive p-6">Failed to load project</div>;
  if (isLoading || !data) {
    return (
      <div className="flex flex-col h-[calc(100vh-8rem)] gap-4">
        <Skeleton className="h-8 w-64" />
        <div className="flex gap-4 flex-1 overflow-hidden">
            <Skeleton className="flex-[0.65] h-full" />
            <Skeleton className="flex-[0.35] h-full" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] gap-4">
      {/* Editor Header */}
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <h1 className="text-2xl font-bold tracking-tight">{data.project.title}</h1>
          <p className="text-sm text-muted-foreground line-clamp-1">
            {data.project.description || 'No description'}
          </p>
        </div>
        <div className="flex items-center gap-4">
          <SaveStatus state={saveState} />
          <StatisticsBar content={content} />
          <Separator orientation="vertical" className="h-6" />
          <VersionHistory 
            projectId={id} 
            onRestore={handleRestore} 
            currentContent={content} 
          />
        </div>
      </div>

      <div className="flex flex-1 gap-4 overflow-hidden min-h-0">
        {/* Main Editor Section (65%) */}
        <div className="flex-[0.65] flex flex-col min-h-0">
            <div className="flex-1 relative">
                <MonacoEditor 
                    value={content} 
                    onChange={handleContentChange} 
                />
            </div>
            <div className="mt-2 flex items-center justify-between text-[10px] text-muted-foreground">
                <div>ID: {data.project.id}</div>
                <div>Last modified: {new Date(data.project.updatedAt).toLocaleString()}</div>
            </div>
        </div>

        {/* AI Side Panel (35%) */}
        <aside className="flex-[0.35] flex flex-col border rounded-lg bg-muted/10 overflow-hidden">
            <div className="p-4 space-y-4 flex-1 flex flex-col overflow-hidden">
                <div className="space-y-2">
                    <h2 className="text-sm font-semibold flex items-center gap-2">
                        <Sparkles className="h-4 w-4 text-primary" />
                        AI Actions
                    </h2>
                    <ActionSelector projectId={id} context={content} />
                </div>
                
                <Separator />

                <BucketList 
                    projectId={id} 
                    originalContent={content} 
                    onMerged={(newContent) => {
                        setContent(newContent);
                        setHasChanges(false);
                        mutate();
                    }}
                />

                <div className="flex-1 flex flex-col overflow-hidden min-h-0">
                    <h2 className="text-sm font-semibold mb-2">Suggestions</h2>
                    
                    {isGenerating ? (
                        <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground animate-in fade-in">
                            <Loader2 className="h-8 w-8 animate-spin mb-2" />
                            <p className="text-xs">Analyzing document...</p>
                        </div>
                    ) : generatedModifications.length > 0 ? (
                        <ScrollArea className="flex-1 pr-3">
                            <div className="space-y-3 pb-4">
                                {generatedModifications.map((mod) => (
                                    <ModificationCard key={mod.id} modification={mod} />
                                ))}
                            </div>
                        </ScrollArea>
                    ) : (
                        <div className="flex-1 flex flex-col items-center justify-center text-center p-4 border-2 border-dashed rounded-lg bg-background/50">
                            <Sparkles className="h-8 w-8 text-muted-foreground/30 mb-2" />
                            <p className="text-xs text-muted-foreground">
                                Select an action above to generate AI improvements.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </aside>
      </div>
    </div>
  );
}
