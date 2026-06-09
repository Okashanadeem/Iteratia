'use client';

import { useModificationStore } from '@/lib/store/use-modification-store';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Trash2, Send, ChevronRight } from 'lucide-react';
import { toast } from 'sonner';
import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

interface BucketListProps {
  projectId: string;
  originalContent: string;
  onMerged: (newContent: string) => void;
}

export function BucketList({ projectId, originalContent, onMerged }: BucketListProps) {
  const { approvedModifications, clearAll, reject } = useModificationStore();
  const [isMerging, setIsMerging] = useState(false);

  const handleMerge = async () => {
    if (approvedModifications.length === 0) return;

    setIsMerging(true);
    try {
      const res = await fetch('/api/ai/merge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          projectId,
          originalContent,
          modifications: approvedModifications,
        }),
      });

      if (!res.ok) throw new Error("Failed to merge modifications");

      const data = await res.json();
      onMerged(data.mergedContent);
      clearAll();
      toast.success("Changes applied and saved to history");
    } catch (err) {
      console.error(err);
      toast.error("Failed to apply changes");
    } finally {
      setIsMerging(false);
    }
  };

  if (approvedModifications.length === 0) return null;

  return (
    <div className="space-y-3 animate-in slide-in-from-bottom-2 duration-300">
      <div className="flex items-center justify-between px-1">
        <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
          Bucket List
          <Badge variant="secondary" className="h-4 px-1 text-[10px]">
            {approvedModifications.length}
          </Badge>
        </h3>
        <Button 
          variant="ghost" 
          size="sm" 
          className="h-6 px-2 text-[10px] text-destructive hover:bg-destructive/10"
          onClick={clearAll}
        >
          <Trash2 className="h-3 w-3 mr-1" />
          Clear
        </Button>
      </div>

      <ScrollArea className="h-[200px] w-full rounded-md border border-dashed bg-background/50 p-2">
        <div className="space-y-2">
          {approvedModifications.map((mod) => (
            <Card key={mod.id} className="bg-background border-none shadow-sm">
              <CardContent className="p-2 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="bg-success/20 p-1 rounded flex-shrink-0">
                    <ChevronRight className="h-3 w-3 text-success" />
                  </div>
                  <span className="text-[10px] font-medium truncate">{mod.title}</span>
                </div>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="h-5 w-5 text-muted-foreground hover:text-destructive flex-shrink-0"
                  onClick={() => reject(mod.id)}
                >
                  <Trash2 className="h-3 w-3" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </ScrollArea>

      <Button 
        className="w-full bg-primary hover:bg-primary/90 text-xs h-9"
        disabled={isMerging}
        onClick={handleMerge}
      >
        {isMerging ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Merging Changes...
          </>
        ) : (
          <>
            <Send className="mr-2 h-4 w-4" />
            Apply All Changes
          </>
        )}
      </Button>
    </div>
  );
}