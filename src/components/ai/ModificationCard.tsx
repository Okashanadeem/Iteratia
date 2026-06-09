'use client';

import { useState } from 'react';
import { Modification } from '@/types/modification';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { DiffViewer } from '@/components/editor/DiffViewer';
import { Check, X, AlertTriangle, ChevronDown, ChevronUp } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useModificationStore } from '@/lib/store/use-modification-store';

interface ModificationCardProps {
  modification: Modification;
  isFirst?: boolean;
}

export function ModificationCard({ modification, isFirst = false }: ModificationCardProps) {
  const { approve, reject } = useModificationStore();
  const [isExpanded, setIsExpanded] = useState(isFirst);

  const riskColors = {
    low: "bg-success/10 text-success border-success/20",
    medium: "bg-warning/10 text-warning border-warning/20",
    high: "bg-destructive/10 text-destructive border-destructive/20",
  };

  return (
    <Card className={cn(
      "overflow-hidden transition-all duration-200 border-primary/10",
      isExpanded ? "ring-1 ring-primary/20 shadow-md" : "hover:border-primary/30"
    )}>
      {/* Collapsed Header - Always Visible */}
      <div 
        className="p-3 flex items-center justify-between cursor-pointer group select-none"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center gap-3 min-w-0">
          <Badge variant="outline" className="text-[9px] uppercase font-bold px-1 h-4 flex-shrink-0">
            {modification.impactArea}
          </Badge>
          <CardTitle className="text-xs font-semibold leading-tight truncate">
            {modification.title}
          </CardTitle>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          {modification.riskLevel === 'high' && !isExpanded && (
            <AlertTriangle className="h-3 w-3 text-destructive" />
          )}
          {isExpanded ? (
            <ChevronUp className="h-4 w-4 text-muted-foreground" />
          ) : (
            <ChevronDown className="h-4 w-4 text-muted-foreground group-hover:text-foreground" />
          )}
        </div>
      </div>

      {/* Expanded Content */}
      {isExpanded && (
        <div className="animate-in slide-in-from-top-1 duration-200">
          <CardContent className="p-3 pt-0 space-y-3">
            <div className="bg-muted/30 p-2 rounded-sm border-l-2 border-primary/30">
              <p className="text-[11px] text-muted-foreground leading-normal italic">
                {modification.reason}
              </p>
            </div>
            
            <div className="space-y-1">
              <span className="text-[9px] uppercase font-bold text-muted-foreground tracking-wider">Proposed Change</span>
              <DiffViewer 
                before={modification.beforeSnippet} 
                after={modification.afterSnippet} 
              />
            </div>
          </CardContent>
          <CardFooter className="p-2 pt-0 grid grid-cols-2 gap-2 bg-muted/5">
            <Button 
              variant="outline" 
              size="sm" 
              className="h-8 text-xs text-destructive hover:bg-destructive/10 hover:text-destructive border-destructive/20"
              onClick={(e) => {
                e.stopPropagation();
                reject(modification.id);
              }}
            >
              <X className="mr-1 h-3 w-3" />
              Reject
            </Button>
            <Button 
              variant="default" 
              size="sm" 
              className="h-8 text-xs bg-success hover:bg-success/90 text-white"
              onClick={(e) => {
                e.stopPropagation();
                approve(modification.id);
              }}
            >
              <Check className="mr-1 h-3 w-3" />
              Done
            </Button>
          </CardFooter>
        </div>
      )}
    </Card>
  );
}