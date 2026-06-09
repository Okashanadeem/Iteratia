'use client';

import { diffWordsWithSpace } from 'diff';
import { cn } from '@/lib/utils';

interface DiffViewerProps {
  before: string;
  after: string;
  className?: string;
}

export function DiffViewer({ before, after, className }: DiffViewerProps) {
  const diff = diffWordsWithSpace(before, after);

  return (
    <div className={cn("text-xs font-mono p-2 bg-muted/30 rounded border leading-relaxed", className)}>
      {diff.map((part, index) => (
        <span
          key={index}
          className={cn(
            part.added && "bg-success/20 text-success-foreground px-0.5 rounded",
            part.removed && "bg-destructive/20 text-destructive-foreground line-through px-0.5 rounded"
          )}
        >
          {part.value}
        </span>
      ))}
    </div>
  );
}
