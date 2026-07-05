import React, { useState, useEffect } from 'react';
import { CreateIncidentRequest, IncidentCategory, IncidentPriority, IncidentSource, SchoolTenant } from '../../types/superAdmin.types';
import { superAdminService } from '../../services/superAdminService';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function CreateIncidentModal({ isOpen, onClose, onSuccess }: Props) {
  const [tenants, setTenants] = useState<SchoolTenant[]>([]);
  const [form, setForm] = useState<Partial<CreateIncidentRequest>>({
    priority: 'MEDIUM',
    status: 'OPEN',
    reportedVia: 'PHONE_CALL',
    category: 'OTHER'
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      superAdminService.getTenants({}, 1, 100).then(res => setTenants(res.data));
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.tenantId || !form.title || !form.category || !form.priority || !form.description || !form.reportedByName || !form.reportedVia) {
      return;
    }
    
    setLoading(true);
    try {
      const tenant = tenants.find(t => t.id === form.tenantId);
      if (tenant) {
        await superAdminService.createIncident({
          ...form,
          schoolName: tenant.schoolName,
          tenantCode: tenant.tenantCode
        } as CreateIncidentRequest);
        onSuccess();
        onClose();
        setForm({ priority: 'MEDIUM', status: 'OPEN', reportedVia: 'PHONE_CALL', category: 'OTHER' });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "block w-full rounded-md border-0 py-1.5 text-slate-900 ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm sm:leading-6";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-xl flex flex-col max-h-[90vh]">
        <div className="px-6 py-4 border-b border-slate-200">
          <h3 className="text-lg font-semibold text-slate-900">Add Incident</h3>
        </div>
        <div className="p-6 overflow-y-auto flex-1">
          <form id="create-incident-form" onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-1">School Tenant *</label>
                <select 
                  required
                  value={form.tenantId || ''} 
                  onChange={e => setForm({...form, tenantId: e.target.value})}
                  className={inputClass}
                >
                  <option value="">Select Tenant...</option>
                  {tenants.map(t => <option key={t.id} value={t.id}>{t.schoolName} ({t.tenantCode})</option>)}
                </select>
              </div>
              
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-1">Issue Title *</label>
                <input required type="text" value={form.title || ''} onChange={e => setForm({...form, title: e.target.value})} className={inputClass} />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Category *</label>
                <select required value={form.category || ''} onChange={e => setForm({...form, category: e.target.value as IncidentCategory})} className={inputClass}>
                  <option value="LOGIN_ACCESS">Login/Access</option>
                  <option value="FEES">Fees</option>
                  <option value="ATTENDANCE">Attendance</option>
                  <option value="STUDENT_DATA">Student Data</option>
                  <option value="STAFF_DATA">Staff Data</option>
                  <option value="BILLING">Billing</option>
                  <option value="BRANDING">Branding</option>
                  <option value="TECHNICAL">Technical</option>
                  <option value="OTHER">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Priority *</label>
                <select required value={form.priority || ''} onChange={e => setForm({...form, priority: e.target.value as IncidentPriority})} className={inputClass}>
                  <option value="LOW">Low</option>
                  <option value="MEDIUM">Medium</option>
                  <option value="HIGH">High</option>
                  <option value="CRITICAL">Critical</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-1">Description *</label>
                <textarea required rows={3} value={form.description || ''} onChange={e => setForm({...form, description: e.target.value})} className={inputClass}></textarea>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Reported By Name *</label>
                <input required type="text" value={form.reportedByName || ''} onChange={e => setForm({...form, reportedByName: e.target.value})} className={inputClass} />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Reported Via *</label>
                <select required value={form.reportedVia || ''} onChange={e => setForm({...form, reportedVia: e.target.value as IncidentSource})} className={inputClass}>
                  <option value="PHONE_CALL">Phone Call</option>
                  <option value="WHATSAPP">WhatsApp</option>
                  <option value="EMAIL">Email</option>
                  <option value="IN_PERSON">In Person</option>
                  <option value="INTERNAL_OBSERVATION">Internal Observation</option>
                  <option value="OTHER">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Reported By Role (Optional)</label>
                <input type="text" value={form.reportedByRole || ''} onChange={e => setForm({...form, reportedByRole: e.target.value})} className={inputClass} />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Contact Mobile (Optional)</label>
                <input type="tel" value={form.contactMobile || ''} onChange={e => setForm({...form, contactMobile: e.target.value})} className={inputClass} />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Assigned To (Optional)</label>
                <input type="text" value={form.assignedToName || ''} onChange={e => setForm({...form, assignedToName: e.target.value})} className={inputClass} />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Internal Notes (Optional)</label>
                <input type="text" value={form.internalNotes || ''} onChange={e => setForm({...form, internalNotes: e.target.value})} className={inputClass} />
              </div>
            </div>
          </form>
        </div>
        <div className="px-6 py-4 border-t border-slate-200 flex justify-end gap-3 bg-slate-50 rounded-b-xl">
          <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50">Cancel</button>
          <button type="submit" form="create-incident-form" disabled={loading} className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 disabled:opacity-50">
            {loading ? 'Saving...' : 'Save Incident'}
          </button>
        </div>
      </div>
    </div>
  );
}
