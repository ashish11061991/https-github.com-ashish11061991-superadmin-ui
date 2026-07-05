import React from 'react';
import { clsx } from 'clsx';

export function IncidentStatusBadge({ status }: { status: string }) {
  const statusColors: Record<string, string> = {
    OPEN: 'bg-red-50 text-red-700 ring-red-600/10',
    IN_PROGRESS: 'bg-amber-50 text-amber-700 ring-amber-600/10',
    WAITING_ON_SCHOOL: 'bg-blue-50 text-blue-700 ring-blue-600/10',
    RESOLVED: 'bg-emerald-50 text-emerald-700 ring-emerald-600/10',
    CLOSED: 'bg-slate-50 text-slate-700 ring-slate-600/10',
  };

  return (
    <span className={clsx("inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset", statusColors[status] || statusColors.CLOSED)}>
      {status.replace(/_/g, ' ')}
    </span>
  );
}
