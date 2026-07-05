import React from 'react';
import { clsx } from 'clsx';
import { AlertTriangle } from 'lucide-react';

export function IncidentPriorityBadge({ priority }: { priority: string }) {
  const priorityColors: Record<string, string> = {
    LOW: 'text-slate-500',
    MEDIUM: 'text-amber-500',
    HIGH: 'text-orange-500',
    CRITICAL: 'text-red-600',
  };

  return (
    <span className={clsx("font-medium flex items-center gap-1", priorityColors[priority] || priorityColors.LOW)}>
      {priority === 'CRITICAL' && <AlertTriangle className="h-3 w-3" />}
      {priority}
    </span>
  );
}
