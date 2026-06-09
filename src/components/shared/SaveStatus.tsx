import { Check, Loader2, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

export type SaveState = 'idle' | 'saving' | 'saved' | 'error';

interface SaveStatusProps {
  state: SaveState;
  className?: string;
}

export function SaveStatus({ state, className }: SaveStatusProps) {
  return (
    <div className={cn("flex items-center gap-2 text-xs font-medium text-muted-foreground", className)}>
      {state === 'saving' && (
        <>
          <Loader2 className="h-3 w-3 animate-spin" />
          <span>Saving...</span>
        </>
      )}
      {state === 'saved' && (
        <>
          <Check className="h-3 w-3 text-success" />
          <span>Saved</span>
        </>
      )}
      {state === 'error' && (
        <>
          <AlertCircle className="h-3 w-3 text-destructive" />
          <span className="text-destructive">Error saving</span>
        </>
      )}
      {state === 'idle' && (
        <span className="opacity-0">Idle</span>
      )}
    </div>
  );
}
