'use client';

import { Button } from '@/components/ui/button';
import { ACTION_PROMPTS } from '@/lib/ai/roles';
import { useModificationStore } from '@/lib/store/use-modification-store';
import { Sparkles } from 'lucide-react';
import { toast } from 'sonner';

interface ActionSelectorProps {
  projectId: string;
  context: string;
}

export function ActionSelector({ projectId, context }: ActionSelectorProps) {
  const { setGenerated, setGenerating, isGenerating } = useModificationStore();

  const handleAction = async (action: string) => {
    if (!context) {
      toast.error("Please add some content first");
      return;
    }

    setGenerating(true);
    try {
      const res = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ projectId, action, context }),
      });

      if (!res.ok) throw new Error("Failed to generate suggestions");

      const data = await res.json();
      setGenerated(data.modifications, data.analysis);
      toast.success("Generated suggestions");
    } catch (err) {
      console.error(err);
      toast.error("Failed to generate suggestions");
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="grid grid-cols-2 gap-2">
      {Object.keys(ACTION_PROMPTS).map((action) => (
        <Button
          key={action}
          variant="outline"
          size="sm"
          className="text-[10px] h-8 justify-start px-2"
          disabled={isGenerating}
          onClick={() => handleAction(action)}
        >
          <Sparkles className="mr-1 h-3 w-3 text-primary" />
          {action.replace(/_/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase())}
        </Button>
      ))}
    </div>
  );
}