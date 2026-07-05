import React from 'react';
import { clsx } from 'clsx';
import { TenantStatus, BrandingStatus } from '../../types/superAdmin.types';

type BadgeType = TenantStatus | BrandingStatus | 'OPEN' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED';

interface StatusBadgeProps {
  status: BadgeType;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const styles: Record<BadgeType, string> = {
    ACTIVE: 'bg-green-50 text-green-700 ring-green-600/20',
    TRIAL: 'bg-blue-50 text-blue-700 ring-blue-600/20',
    PENDING: 'bg-amber-50 text-amber-700 ring-amber-600/20',
    SUSPENDED: 'bg-red-50 text-red-700 ring-red-600/20',
    NOT_STARTED: 'bg-slate-100 text-slate-700 ring-slate-600/20',
    PARTIAL: 'bg-amber-50 text-amber-700 ring-amber-600/20',
    COMPLETE: 'bg-green-50 text-green-700 ring-green-600/20',
    OPEN: 'bg-amber-50 text-amber-700 ring-amber-600/20',
    IN_PROGRESS: 'bg-blue-50 text-blue-700 ring-blue-600/20',
    RESOLVED: 'bg-indigo-50 text-indigo-700 ring-indigo-600/20',
    CLOSED: 'bg-slate-100 text-slate-700 ring-slate-600/20',
  };

  const labels: Record<BadgeType, string> = {
    ACTIVE: 'Active',
    TRIAL: 'Trial',
    PENDING: 'Pending',
    SUSPENDED: 'Suspended',
    NOT_STARTED: 'Not Started',
    PARTIAL: 'Partial',
    COMPLETE: 'Complete',
    OPEN: 'Open',
    IN_PROGRESS: 'In Progress',
    RESOLVED: 'Resolved',
    CLOSED: 'Closed',
  };

  return (
    <span
      className={clsx(
        'inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset',
        styles[status],
        className
      )}
    >
      {labels[status]}
    </span>
  );
}
