import React, { useState } from 'react';
import { PlatformIncident } from '../../types/superAdmin.types';
import { superAdminService } from '../../services/superAdminService';

interface Props {
  incident: PlatformIncident | null;
  onClose: () => void;
  onSuccess: () => void;
}

export function AssignIncidentModal({ incident, onClose, onSuccess }: Props) {
  const [assigneeName, setAssigneeName] = useState(incident?.assignedToName || '');
  const [loading, setLoading] = useState(false);

  if (!incident) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!assigneeName) return;
    
    setLoading(true);
    try {
      await superAdminService.assignIncident(incident.id, assigneeName);
      onSuccess();
      onClose();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
      <div className="w-full max-w-sm bg-white rounded-xl shadow-xl flex flex-col">
        <div className="px-6 py-4 border-b border-slate-200">
          <h3 className="text-lg font-semibold text-slate-900">Assign Incident</h3>
        </div>
        <div className="p-6">
          <form id="assign-incident-form" onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Assign To</label>
              <input 
                required 
                type="text" 
                value={assigneeName} 
                onChange={e => setAssigneeName(e.target.value)} 
                className="block w-full rounded-md border-0 py-1.5 text-slate-900 ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm sm:leading-6" 
                placeholder="Enter team member name"
              />
            </div>
          </form>
        </div>
        <div className="px-6 py-4 border-t border-slate-200 flex justify-end gap-3 bg-slate-50 rounded-b-xl">
          <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50">Cancel</button>
          <button type="submit" form="assign-incident-form" disabled={loading || !assigneeName} className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 disabled:opacity-50">
            {loading ? 'Saving...' : 'Assign'}
          </button>
        </div>
      </div>
    </div>
  );
}
