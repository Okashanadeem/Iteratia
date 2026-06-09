interface StatisticsBarProps {
  content: string;
}

export function StatisticsBar({ content }: StatisticsBarProps) {
  const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;
  const charCount = content.length;

  return (
    <div className="flex items-center gap-4 text-xs text-muted-foreground bg-muted/50 px-3 py-1 rounded-full">
      <div>
        <span className="font-semibold">{wordCount}</span> words
      </div>
      <div className="w-px h-3 bg-border" />
      <div>
        <span className="font-semibold">{charCount}</span> characters
      </div>
    </div>
  );
}
