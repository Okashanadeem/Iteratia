'use client';

import { useState } from 'react';
import useSWR from 'swr';
import { Version } from '@/types/version';
import { 
  Sheet, 
  SheetContent, 
  SheetDescription, 
  SheetHeader, 
  SheetTitle, 
  SheetTrigger 
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { History, RotateCcw, FileText, Loader2, Save } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { toast } from 'sonner';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

interface VersionHistoryProps {
  projectId: string;
  onRestore: (content: string) => void;
  currentContent: string;
}

export function VersionHistory({ projectId, onRestore, currentContent }: VersionHistoryProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { data, error, isLoading, mutate } = useSWR<{ versions: Version[] }>(
    isOpen ? `/api/versions/${projectId}` : null, 
    fetcher
  );

  const [restoringId, setRestoringId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const handleRestore = async (versionId: string) => {
    setRestoringId(versionId);
    try {
      const res = await fetch(`/api/versions/${versionId}/restore`, {
        method: 'POST',
      });

      if (!res.ok) throw new Error("Failed to restore version");

      const data = await res.json();
      onRestore(data.content);
      toast.success("Version restored successfully");
      mutate(); // Refresh history
      setIsOpen(false);
    } catch (err) {
      console.error(err);
      toast.error("Failed to restore version");
    } finally {
      setRestoringId(null);
    }
  };

  const handleManualCheckpoint = async () => {
    setSaving(true);
    try {
      const res = await fetch('/api/versions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          projectId, 
          content: currentContent,
          message: "Manual checkpoint" 
        }),
      });

      if (!res.ok) throw new Error("Failed to create checkpoint");

      toast.success("Checkpoint created");
      mutate();
    } catch (err) {
      console.error(err);
      toast.error("Failed to create checkpoint");
    } finally {
      setSaving(false);
    }
  };

  const getSourceBadge = (source: Version['source']) => {
    switch (source) {
      case 'manual': return <Badge variant="outline" className="text-[10px] text-blue-500 border-blue-200">Manual</Badge>;
      case 'ai-merge': return <Badge variant="outline" className="text-[10px] text-purple-500 border-purple-200">AI Merge</Badge>;
      case 'restore': return <Badge variant="outline" className="text-[10px] text-amber-500 border-amber-200">Restored</Badge>;
    }
  };

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button variant="outline" size="sm" className="h-8 gap-2">
          <History className="h-4 w-4" />
          History
        </Button>
      </SheetTrigger>
      <SheetContent className="sm:max-w-md flex flex-col">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <History className="h-5 w-5" />
            Version History
          </SheetTitle>
          <SheetDescription>
            View and restore previous document checkpoints.
          </SheetDescription>
        </SheetHeader>

        <div className="mt-4 flex gap-2">
          <Button 
            variant="secondary" 
            size="sm" 
            className="flex-1 h-8 text-xs" 
            onClick={handleManualCheckpoint}
            disabled={saving}
          >
            {saving ? <Loader2 className="mr-2 h-3 w-3 animate-spin" /> : <Save className="mr-2 h-3 w-3" />}
            Create Checkpoint
          </Button>
        </div>

        <div className="flex-1 mt-6 overflow-hidden min-h-0">
          {isLoading ? (
            <div className="flex items-center justify-center h-40 text-muted-foreground">
              <Loader2 className="h-6 w-6 animate-spin mr-2" />
              <span>Loading history...</span>
            </div>
          ) : data?.versions?.length === 0 ? (
            <div className="text-center py-20 text-muted-foreground text-sm border-2 border-dashed rounded-lg">
              No versions found.
            </div>
          ) : (
            <ScrollArea className="h-full pr-4">
              <div className="space-y-4">
                {data?.versions.map((v) => (
                  <div key={v.id} className="group relative border rounded-lg p-3 hover:bg-muted/50 transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        {getSourceBadge(v.source)}
                        <span className="text-[10px] text-muted-foreground font-mono">
                          {v.id}
                        </span>
                      </div>
                      <span className="text-[10px] text-muted-foreground italic">
                        {formatDistanceToNow(new Date(v.createdAt), { addSuffix: true })}
                      </span>
                    </div>
                    
                    <p className="text-xs font-medium mb-3 line-clamp-2">
                      {v.message || "No message provided"}
                    </p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                        <FileText className="h-3 w-3" />
                        {v.metadata.wordCount} words
                      </div>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="h-7 text-[10px] opacity-0 group-hover:opacity-100 transition-opacity"
                        disabled={restoringId === v.id}
                        onClick={() => handleRestore(v.id)}
                      >
                        {restoringId === v.id ? (
                          <Loader2 className="h-3 w-3 animate-spin mr-1" />
                        ) : (
                          <RotateCcw className="h-3 w-3 mr-1" />
                        )}
                        Restore
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
