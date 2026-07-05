import React from 'react';
import { PlatformIncident } from '../../types/superAdmin.types';
import { formatDate } from '../../utils/superAdminFormatters';
import { IncidentPriorityBadge, IncidentStatusBadge } from './IncidentBadges'; 

interface Props {
  incident: PlatformIncident | null;
  onClose: () => void;
}

export function IncidentDetailModal({ incident, onClose }: Props) {
  if (!incident) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
      <div className="w-full max-w-lg bg-white rounded-xl shadow-xl flex flex-col max-h-[90vh]">
        <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center">
          <h3 className="text-lg font-semibold text-slate-900">Incident Details</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-500">&times;</button>
        </div>
        <div className="p-6 overflow-y-auto flex-1 space-y-4">
          <div>
            <h4 className="text-base font-medium text-slate-900">{incident.title}</h4>
            <p className="text-sm text-slate-500 mt-1">{incident.schoolName} ({incident.tenantCode})</p>
          </div>
          <div className="flex gap-2">
            <IncidentStatusBadge status={incident.status} />
            <IncidentPriorityBadge priority={incident.priority} />
          </div>
          <div className="bg-slate-50 p-3 rounded-md text-sm text-slate-700">
            {incident.description}
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="block text-slate-500">Category</span>
              <span className="font-medium text-slate-900">{incident.category.replace(/_/g, ' ')}</span>
            </div>
            <div>
              <span className="block text-slate-500">Reported By</span>
              <span className="font-medium text-slate-900">{incident.createdByName} {incident.createdByRole ? `(${incident.createdByRole})` : ''}</span>
            </div>
            <div>
              <span className="block text-slate-500">Reported Via</span>
              <span className="font-medium text-slate-900">{incident.reportedVia ? incident.reportedVia.replace(/_/g, ' ') : 'N/A'}</span>
            </div>
            <div>
              <span className="block text-slate-500">Contact Mobile</span>
              <span className="font-medium text-slate-900">{incident.contactMobile || 'N/A'}</span>
            </div>
            <div>
              <span className="block text-slate-500">Assigned To</span>
              <span className="font-medium text-slate-900">{incident.assignedToName || 'Unassigned'}</span>
            </div>
            <div>
              <span className="block text-slate-500">Created</span>
              <span className="font-medium text-slate-900">{formatDate(incident.createdAt)}</span>
            </div>
          </div>
        </div>
        <div className="px-6 py-4 border-t border-slate-200 flex justify-end bg-slate-50 rounded-b-xl">
          <button onClick={onClose} className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50">Close</button>
        </div>
      </div>
    </div>
  );
}
